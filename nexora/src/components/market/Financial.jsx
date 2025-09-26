import React, { useState, useEffect } from 'react';

const Financial = () => {
  const [filters, setFilters] = useState({
    stockPerformance: '',
    buyerHolder: '',
    mutualFundHolders: '',
    growth: ''
  });
  const [tableData, setTableData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({ ...prev, [filterName]: value }));
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleDownloadCSV = () => {
    const headers = [
      'Company Name', 'Domain', 'Industry', 'Sector',
      'Full Time employees', 'Investor Website', 'Exchange', 'Address', 'City',
      'State', 'Country', 'Contact', 'Date & Time', 'Current Price', 'Market Cap',
      'Total Revenue', 'Revenue Growth', 'Profit Growth', 'Dividend Rate',
      'Dividend Yield', 'Date of Last Dividend', 'Five Years Average Dividend Yield',
      'Currency'
    ];

    const csvContent = [
      headers.join(','),
      ...tableData.map(row => Object.values({

        companyName: row.companyName,
        domain: row.domain,
        industry: row.industry,
        sector: row.sector,
        fullTimeEmployees: row.fullTimeEmployees,
        investorWebsite: row.investorWebsite,
        exchange: row.exchange,
        address: row.address,
        city: row.city,
        state: row.state,
        country: row.country,
        contact: row.contact,
        dateTime: row.dateTime,
        currentPrice: row.currentPrice,
        marketCap: row.marketCap,
        totalRevenue: row.totalRevenue,
        revenueGrowth: row.revenueGrowth,
        profitGrowth: row.profitGrowth,
        dividendRate: row.dividendRate,
        dividendYield: row.dividendYield,
        lastDividendDate: row.lastDividendDate,
        fiveYearAvgDividendYield: row.fiveYearAvgDividendYield,
        currency: row.currency
      }).map(value => `"${value}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', 'financial_data.csv');
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:5000/api/financial');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        // The API returns a limited set of fields, we map them here.
        // Other fields will be empty or have placeholders.
        const mappedData = data.map(item => ({
          ...item, // includes companyName, domain, industry, fullTimeEmployees, etc.

          sector: 'N/A',
          investorWebsite: 'N/A',
          state: 'N/A',
          contact: 'N/A',
          dateTime: 'N/A',
          currentPrice: 'N/A',
          revenueGrowth: 'N/A',
          profitGrowth: 'N/A',
          dividendRate: 'N/A',
          dividendYield: 'N/A',
          lastDividendDate: 'N/A',
          fiveYearAvgDividendYield: 'N/A',
          currency: 'N/A'
        }));
        setTableData(mappedData);
      } catch (e) {
        setError(e.message);
        console.error("Failed to fetch Financial data:", e);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);


  const filteredData = tableData.filter(row => {
    const matchesSearchTerm = Object.values(row).some(value =>
      String(value).toLowerCase().includes(searchTerm.toLowerCase())
    );

    const matchesFilters =
      (filters.stockPerformance === '' || (filters.stockPerformance === 'High' && row.revenueGrowth && parseFloat(row.revenueGrowth) > 10) || (filters.stockPerformance === 'Medium' && row.revenueGrowth && parseFloat(row.revenueGrowth) <= 10 && parseFloat(row.revenueGrowth) > 5) || (filters.stockPerformance === 'Low' && row.revenueGrowth && parseFloat(row.revenueGrowth) <= 5)) &&
      (filters.buyerHolder === '' || (filters.buyerHolder === 'Institutional' && row.marketCap && parseFloat(row.marketCap) > 10) || (filters.buyerHolder === 'Retail' && row.marketCap && parseFloat(row.marketCap) <= 10)) &&
      (filters.mutualFundHolders === '' || (filters.mutualFundHolders === 'High' && row.marketCap && parseFloat(row.marketCap) > 20) || (filters.mutualFundHolders === 'Medium' && row.marketCap && parseFloat(row.marketCap) <= 20 && parseFloat(row.marketCap) > 5) || (filters.mutualFundHolders === 'Low' && row.marketCap && parseFloat(row.marketCap) <= 5)) &&
      (filters.growth === '' || (filters.growth === 'High' && row.profitGrowth && parseFloat(row.profitGrowth) > 15) || (filters.growth === 'Medium' && row.profitGrowth && parseFloat(row.profitGrowth) <= 15 && parseFloat(row.profitGrowth) > 8) || (filters.growth === 'Low' && row.profitGrowth && parseFloat(row.profitGrowth) <= 8));

    return matchesSearchTerm && matchesFilters;
  });

  if (loading) {
    return <div>Loading Financial data...</div>;
  }

  if (error) {
    return <div>Error fetching data: {error}</div>;
  }

  return (
    <div className="financial-section-container">
      <div className="header-controls">
        <h2>Financial</h2>
        <div className="action-items">
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={handleSearchChange}
            />
            <span className="search-icon">🔍</span>
          </div>
          <button className="download-csv-btn" onClick={handleDownloadCSV}>
            Download CSV
          </button>
        </div>
      </div>
      
      <div className="section-subtle-divider" />
      <div className="filters">
        {/* same filters */}
      </div>
      
      <div className="table-container"> 
        <table>
          <thead>
            <tr>
              <th colSpan="9">About</th>
              <th colSpan="6">Location</th>
              <th colSpan="7">Finance</th>
              <th colSpan="5">Dividend</th>
            </tr>
            <tr>

              <th>Company Name</th>
              <th>Domain</th>
              <th>Industry</th>
              <th>Sector</th>
              <th>Full Time employees</th>
              <th>Investor Website</th>
              
              <th>Exchange</th>
              <th>Address</th>
              <th>City</th>
              <th>State</th>
              <th>Country</th>
              <th>Contact</th>
              
              <th>Date & Time</th>
              <th>Current Price</th>
              <th>Market Cap</th>
              <th>Total Revenue</th>
              <th>Revenue Growth</th>
              <th>Profit Growth</th>
              
              <th>Dividend Rate</th>
              <th>Dividend Yield</th>
              <th>Date of Last Dividend</th>
              <th>Five Years Average Dividend Yield</th>
              <th>Currency</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((row, index) => (
              <tr key={index}>
                {/* About */}

                <td>{row.companyName}</td>
                <td>{row.domain}</td>
                <td>{row.industry}</td>
                <td>{row.sector}</td>
                <td>{row.fullTimeEmployees}</td>
                <td>{row.investorWebsite}</td>
                
                {/* Location */}
                <td>{row.exchange}</td>
                <td>{row.address}</td>
                <td>{row.city}</td>
                <td>{row.state}</td>
                <td>{row.country}</td>
                <td>{row.contact}</td>
                
                {/* Finance */}
                <td>{row.dateTime}</td>
                <td>{row.currentPrice}</td>
                <td>{row.marketCap}</td>
                <td>{row.totalRevenue}</td>
                <td>{row.revenueGrowth}</td>
                <td>{row.profitGrowth}</td>
                
                {/* Dividend */}
                <td>{row.dividendRate}</td>
                <td>{row.dividendYield}</td>
                <td>{row.lastDividendDate}</td>
                <td>{row.fiveYearAvgDividendYield}</td>
                <td>{row.currency}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Financial;
