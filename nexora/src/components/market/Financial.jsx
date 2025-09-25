import React, { useState } from 'react';

const Financial = () => {
  const [filters, setFilters] = useState({
    stockPerformance: '',
    buyerHolder: '',
    mutualFundHolders: '',
    growth: ''
  });
  const [searchTerm, setSearchTerm] = useState('');

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({ ...prev, [filterName]: value }));
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleDownloadCSV = () => {
    // Basic CSV download logic
    const headers = [
      'ID', 'NAICS', 'Unique ID', 'Company Name', 'Domain', 'Industry', 'Sector',
      'Full Time employees', 'Investor Website', 'Exchange', 'Address', 'City',
      'State', 'Country', 'Contact', 'Date & Time', 'Current Price', 'Market Cap',
      'Total Revenue', 'Revenue Growth', 'Profit Growth', 'Dividend Rate',
      'Dividend Yield', 'Date of Last Dividend', 'Five Years Average Dividend Yield',
      'Currency', 'Category', 'Keyword', 'Page URL', 'Previous Detected Date',
      'Last Detected Date', 'Tech Status', 'Explanation', 'Renewal Date'
    ];

    const csvContent = [
      headers.join(','),
      ...tableData.map(row => Object.values(row).map(value => `"${value}"`).join(','))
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

  const tableData = [
    {
      id: 'FC001',
      naics: '522110',
      uniqueId: 'FIN-789456',
      companyName: 'FinanceCorp',
      domain: 'financecorp.com',
      industry: 'Banking',
      sector: 'Financial Services',
      fullTimeEmployees: 8500,
      investorWebsite: 'invest.financecorp.com',
      exchange: 'NYSE',
      address: '123 Wall Street',
      city: 'New York',
      state: 'NY',
      country: 'USA',
      contact: 'investor@financecorp.com',
      dateTime: '2023-05-15 14:30',
      currentPrice: 125.75,
      marketCap: '45.2B',
      totalRevenue: '12.8B',
      revenueGrowth: '8.2%',
      profitGrowth: '12.5%',
      dividendRate: 2.40,
      dividendYield: '1.9%',
      lastDividendDate: '2023-03-15',
      fiveYearAvgDividendYield: '2.1%',
      currency: 'USD',
      category: 'Banking',
      keyword: 'payment systems',
      pageUrl: 'financecorp.com/solutions',
      previousDetectedDate: '2023-04-05',
      lastDetectedDate: '2023-05-12',
      techStatus: 'Active',
      explanation: 'Upgrading payment infrastructure',
      renewalDate: '2024-06-30'
    },
    {
      id: 'IP002',
      naics: '523910',
      uniqueId: 'INV-123789',
      companyName: 'InvestPro',
      domain: 'investpro.com',
      industry: 'Investment',
      sector: 'Financial Services',
      fullTimeEmployees: 3200,
      investorWebsite: 'ir.investpro.com',
      exchange: 'NASDAQ',
      address: '456 Financial Ave',
      city: 'Boston',
      state: 'MA',
      country: 'USA',
      contact: 'ir@investpro.com',
      dateTime: '2023-05-08 10:15',
      currentPrice: 89.50,
      marketCap: '18.7B',
      totalRevenue: '5.4B',
      revenueGrowth: '6.7%',
      profitGrowth: '9.3%',
      dividendRate: 1.60,
      dividendYield: '1.8%',
      lastDividendDate: '2023-03-10',
      fiveYearAvgDividendYield: '1.9%',
      currency: 'USD',
      category: 'Investment',
      keyword: 'portfolio management',
      pageUrl: 'investpro.com/solutions',
      previousDetectedDate: '2023-03-18',
      lastDetectedDate: '2023-05-08',
      techStatus: 'Evaluating',
      explanation: 'Considering new portfolio tools',
      renewalDate: '2023-12-15'
    },
    {
      id: 'WB003',
      naics: '523930',
      uniqueId: 'WB-456123',
      companyName: 'WealthBuilder',
      domain: 'wealthbuilder.com',
      industry: 'Financial Planning',
      sector: 'Financial Services',
      fullTimeEmployees: 1200,
      investorWebsite: 'investors.wealthbuilder.com',
      exchange: 'NYSE',
      address: '789 Capital Blvd',
      city: 'San Francisco',
      state: 'CA',
      country: 'USA',
      contact: 'contact@wealthbuilder.com',
      dateTime: '2023-05-02 16:45',
      currentPrice: 65.25,
      marketCap: '7.8B',
      totalRevenue: '2.1B',
      revenueGrowth: '15.3%',
      profitGrowth: '18.7%',
      dividendRate: 0.90,
      dividendYield: '1.4%',
      lastDividendDate: '2023-02-28',
      fiveYearAvgDividendYield: '1.2%',
      currency: 'USD',
      category: 'Financial Planning',
      keyword: 'advisory platform',
      pageUrl: 'wealthbuilder.com/platform',
      previousDetectedDate: '2023-02-28',
      lastDetectedDate: '2023-05-02',
      techStatus: 'Contract Pending',
      explanation: 'Finalizing advisory platform purchase',
      renewalDate: '2024-03-31'
    },
    {
      id: 'GS004',
      naics: '522110',
      uniqueId: 'GS-112233',
      companyName: 'GlobalSavings',
      domain: 'globalsavings.com',
      industry: 'Banking',
      sector: 'Financial Services',
      fullTimeEmployees: 6000,
      investorWebsite: 'ir.globalsavings.com',
      exchange: 'LSE',
      address: '10 Downing Street',
      city: 'London',
      state: 'England',
      country: 'UK',
      contact: 'investor@globalsavings.com',
      dateTime: '2023-05-10 09:00',
      currentPrice: 210.30,
      marketCap: '60.5B',
      totalRevenue: '15.0B',
      revenueGrowth: '7.5%',
      profitGrowth: '11.0%',
      dividendRate: 3.10,
      dividendYield: '1.5%',
      lastDividendDate: '2023-03-20',
      fiveYearAvgDividendYield: '1.6%',
      currency: 'GBP',
      category: 'Retail Banking',
      keyword: 'online banking',
      pageUrl: 'globalsavings.com/digital',
      previousDetectedDate: '2023-04-01',
      lastDetectedDate: '2023-05-09',
      techStatus: 'Active',
      explanation: 'Launching new digital products',
      renewalDate: '2024-09-15'
    },
    {
      id: 'CF005',
      naics: '523110',
      uniqueId: 'CF-445566',
      companyName: 'CapitalFlow',
      domain: 'capitalflow.com',
      industry: 'Investment Banking',
      sector: 'Financial Services',
      fullTimeEmployees: 9000,
      investorWebsite: 'investors.capitalflow.com',
      exchange: 'FWB',
      address: 'Mainzer Landstrasse 1',
      city: 'Frankfurt',
      state: 'Hessen',
      country: 'Germany',
      contact: 'ir@capitalflow.com',
      dateTime: '2023-05-11 11:30',
      currentPrice: 95.80,
      marketCap: '30.1B',
      totalRevenue: '10.2B',
      revenueGrowth: '9.1%',
      profitGrowth: '14.0%',
      dividendRate: 1.80,
      dividendYield: '1.9%',
      lastDividendDate: '2023-03-25',
      fiveYearAvgDividendYield: '2.0%',
      currency: 'EUR',
      category: 'Corporate Finance',
      keyword: 'mergers acquisitions',
      pageUrl: 'capitalflow.com/mandA',
      previousDetectedDate: '2023-04-10',
      lastDetectedDate: '2023-05-10',
      techStatus: 'Evaluating',
      explanation: 'Assessing new M&A analytics tools',
      renewalDate: '2024-01-20'
    },
    {
      id: 'SM006',
      naics: '523920',
      uniqueId: 'SM-778899',
      companyName: 'SecureMarkets',
      domain: 'securemarkets.com',
      industry: 'Securities Brokerage',
      sector: 'Financial Services',
      fullTimeEmployees: 2500,
      investorWebsite: 'securemarkets.com/investor',
      exchange: 'TSE',
      address: '1 Financial Place',
      city: 'Toronto',
      state: 'ON',
      country: 'Canada',
      contact: 'info@securemarkets.com',
      dateTime: '2023-05-07 13:00',
      currentPrice: 72.10,
      marketCap: '12.3B',
      totalRevenue: '3.8B',
      revenueGrowth: '10.5%',
      profitGrowth: '13.2%',
      dividendRate: 1.10,
      dividendYield: '1.5%',
      lastDividendDate: '2023-02-20',
      fiveYearAvgDividendYield: '1.4%',
      currency: 'CAD',
      category: 'Online Brokerage',
      keyword: 'trading platform',
      pageUrl: 'securemarkets.com/trading',
      previousDetectedDate: '2023-03-01',
      lastDetectedDate: '2023-05-06',
      techStatus: 'Contract Pending',
      explanation: 'Negotiating new trading software',
      renewalDate: '2023-11-01'
    },
    {
      id: 'AZ007',
      naics: '524110',
      uniqueId: 'AZ-112233',
      companyName: 'AlphaZone Insurance',
      domain: 'alphazoneinsurance.com',
      industry: 'Insurance',
      sector: 'Financial Services',
      fullTimeEmployees: 4000,
      investorWebsite: 'invest.alphazoneinsurance.com',
      exchange: 'ASX',
      address: '200 Pitt Street',
      city: 'Sydney',
      state: 'NSW',
      country: 'Australia',
      contact: 'investors@alphazoneinsurance.com',
      dateTime: '2023-05-14 10:00',
      currentPrice: 45.60,
      marketCap: '9.9B',
      totalRevenue: '3.0B',
      revenueGrowth: '5.0%',
      profitGrowth: '7.8%',
      dividendRate: 0.70,
      dividendYield: '1.5%',
      lastDividendDate: '2023-03-01',
      fiveYearAvgDividendYield: '1.3%',
      currency: 'AUD',
      category: 'Life Insurance',
      keyword: 'policy management',
      pageUrl: 'alphazoneinsurance.com/policies',
      previousDetectedDate: '2023-03-10',
      lastDetectedDate: '2023-05-13',
      techStatus: 'Active',
      explanation: 'Implementing new claims processing system',
      renewalDate: '2024-07-20'
    },
    {
      id: 'PT008',
      naics: '522320',
      uniqueId: 'PT-445566',
      companyName: 'Paymentech Solutions',
      domain: 'paymentech.com',
      industry: 'Payment Processing',
      sector: 'Financial Services',
      fullTimeEmployees: 1800,
      investorWebsite: 'ir.paymentech.com',
      exchange: 'HKEX',
      address: '8 Connaught Place',
      city: 'Hong Kong',
      state: 'HK',
      country: 'China',
      contact: 'investor@paymentech.com',
      dateTime: '2023-05-09 15:00',
      currentPrice: 200.00,
      marketCap: '25.0B',
      totalRevenue: '7.5B',
      revenueGrowth: '18.0%',
      profitGrowth: '22.0%',
      dividendRate: 0,
      dividendYield: '0%',
      lastDividendDate: 'N/A',
      fiveYearAvgDividendYield: '0%',
      currency: 'HKD',
      category: 'Fintech',
      keyword: 'e-commerce payments',
      pageUrl: 'paymentech.com/ecommerce',
      previousDetectedDate: '2023-03-15',
      lastDetectedDate: '2023-05-08',
      techStatus: 'Evaluating',
      explanation: 'Researching blockchain payment solutions',
      renewalDate: '2024-02-10'
    },
    {
      id: 'CR009',
      naics: '523990',
      uniqueId: 'CR-778899',
      companyName: 'CreditReach',
      domain: 'creditreach.com',
      industry: 'Credit Services',
      sector: 'Financial Services',
      fullTimeEmployees: 950,
      investorWebsite: 'creditreach.com/investor-relations',
      exchange: 'BMV',
      address: 'Paseo de la Reforma 295',
      city: 'Mexico City',
      state: 'CDMX',
      country: 'Mexico',
      contact: 'ir@creditreach.com',
      dateTime: '2023-05-06 11:00',
      currentPrice: 35.00,
      marketCap: '5.1B',
      totalRevenue: '1.5B',
      revenueGrowth: '11.0%',
      profitGrowth: '16.0%',
      dividendRate: 0.50,
      dividendYield: '1.4%',
      lastDividendDate: '2023-02-10',
      fiveYearAvgDividendYield: '1.1%',
      currency: 'MXN',
      category: 'Credit Reporting',
      keyword: 'risk assessment',
      pageUrl: 'creditreach.com/risk',
      previousDetectedDate: '2023-02-20',
      lastDetectedDate: '2023-05-05',
      techStatus: 'Contract Pending',
      explanation: 'Procuring new credit scoring models',
      renewalDate: '2024-04-01'
    },
    {
      id: 'AB010',
      naics: '522291',
      uniqueId: 'AB-121212',
      companyName: 'AssetBridge',
      domain: 'assetbridge.com',
      industry: 'Non-depository Credit Intermediation',
      sector: 'Financial Services',
      fullTimeEmployees: 1500,
      investorWebsite: 'investors.assetbridge.com',
      exchange: 'FWB',
      address: 'Wallstrasse 5',
      city: 'Berlin',
      state: 'Berlin',
      country: 'Germany',
      contact: 'contact@assetbridge.com',
      dateTime: '2023-05-03 14:00',
      currentPrice: 150.00,
      marketCap: '20.0B',
      totalRevenue: '6.0B',
      revenueGrowth: '9.8%',
      profitGrowth: '11.5%',
      dividendRate: 2.00,
      dividendYield: '1.3%',
      lastDividendDate: '2023-03-05',
      fiveYearAvgDividendYield: '1.5%',
      currency: 'EUR',
      category: 'Lending',
      keyword: 'loan origination',
      pageUrl: 'assetbridge.com/lending',
      previousDetectedDate: '2023-03-08',
      lastDetectedDate: '2023-05-02',
      techStatus: 'Active',
      explanation: 'Streamlining loan application process',
      renewalDate: '2024-10-25'
    }
  ];

  const filteredData = tableData.filter(row => {
    const matchesSearchTerm = Object.values(row).some(value =>
      String(value).toLowerCase().includes(searchTerm.toLowerCase())
    );

    const matchesFilters =
      (filters.stockPerformance === '' || (filters.stockPerformance === 'High' && row.revenueGrowth && parseFloat(row.revenueGrowth) > 10) || (filters.stockPerformance === 'Medium' && row.revenueGrowth && parseFloat(row.revenueGrowth) <= 10 && parseFloat(row.revenueGrowth) > 5) || (filters.stockPerformance === 'Low' && row.revenueGrowth && parseFloat(row.revenueGrowth) <= 5)) &&
      (filters.buyerHolder === '' || (filters.buyerHolder === 'Institutional' && row.marketCap && parseFloat(row.marketCap) > 10) || (filters.buyerHolder === 'Retail' && row.marketCap && parseFloat(row.marketCap) <= 10)) && // Simplified example logic
      (filters.mutualFundHolders === '' || (filters.mutualFundHolders === 'High' && row.marketCap && parseFloat(row.marketCap) > 20) || (filters.mutualFundHolders === 'Medium' && row.marketCap && parseFloat(row.marketCap) <= 20 && parseFloat(row.marketCap) > 5) || (filters.mutualFundHolders === 'Low' && row.marketCap && parseFloat(row.marketCap) <= 5)) && // Simplified example logic
      (filters.growth === '' || (filters.growth === 'High' && row.profitGrowth && parseFloat(row.profitGrowth) > 15) || (filters.growth === 'Medium' && row.profitGrowth && parseFloat(row.profitGrowth) <= 15 && parseFloat(row.profitGrowth) > 8) || (filters.growth === 'Low' && row.profitGrowth && parseFloat(row.profitGrowth) <= 8)); // Simplified example logic

    return matchesSearchTerm && matchesFilters;
  });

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
      
      <div className="filters">
        <div className="filter-group">
          <label>Stock Performance</label>
          <select 
            value={filters.stockPerformance}
            onChange={(e) => handleFilterChange('stockPerformance', e.target.value)}
          >
            <option value="">All</option>
            <option value="High">High (Revenue Growth &gt; 10%)</option>
            <option value="Medium">Medium (Revenue Growth 5-10%)</option>
            <option value="Low">Low (Revenue Growth &lt;= 5%)</option>
          </select>
        </div>
        
        <div className="filter-group">
          <label>Buyer Holder</label>
          <select 
            value={filters.buyerHolder}
            onChange={(e) => handleFilterChange('buyerHolder', e.target.value)}
          >
            <option value="">All</option>
            <option value="Institutional">Institutional (Market Cap &gt; 10B)</option>
            <option value="Retail">Retail (Market Cap &lt;= 10B)</option>
          </select>
        </div>
        
        <div className="filter-group">
          <label>Mutual Fund Holders</label>
          <select 
            value={filters.mutualFundHolders}
            onChange={(e) => handleFilterChange('mutualFundHolders', e.target.value)}
          >
            <option value="">All</option>
            <option value="High">High (Market Cap &gt; 20B)</option>
            <option value="Medium">Medium (Market Cap 5-20B)</option>
            <option value="Low">Low (Market Cap &lt;= 5B)</option>
          </select>
        </div>
        
        <div className="filter-group">
          <label>Growth</label>
          <select 
            value={filters.growth}
            onChange={(e) => handleFilterChange('growth', e.target.value)}
          >
            <option value="">All</option>
            <option value="High">High (Profit Growth &gt; 15%)</option>
            <option value="Medium">Medium (Profit Growth 8-15%)</option>
            <option value="Low">Low (Profit Growth &lt;= 8%)</option>
          </select>
        </div>
      </div>
      
      <div className="table-container"> 
        <table>
          <thead>
            <tr>
              <th colSpan="9">About</th>
              <th colSpan="6">Location</th>
              <th colSpan="7">Finance</th>
              <th colSpan="5">Dividend</th>
              <th colSpan="1">Ownership Structure</th>
              <th colSpan="7">Technographics</th>
              <th colSpan="1">Renewal Intelligence</th>
            </tr>
            <tr>
              <th>ID</th>
              <th>NAICS</th>
              <th>Unique ID</th>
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
              
              <th>Category</th>
              <th>Keyword</th>
              <th>Page URL</th>
              <th>Previous Detected Date</th>
              <th>Last Detected Date</th>
              <th>Tech Status</th>
              <th>Explanation</th>
              
              <th>Renewal Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((row, index) => (
              <tr key={index}>
                {/* About */}
                <td>{row.id}</td>
                <td>{row.naics}</td>
                <td>{row.uniqueId}</td>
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
                
                {/* Technographics */}
                <td>{row.category}</td>
                <td>{row.keyword}</td>
                <td>{row.pageUrl}</td>
                <td>{row.previousDetectedDate}</td>
                <td>{row.lastDetectedDate}</td>
                <td>{row.techStatus}</td>
                <td>{row.explanation}</td>
                
                {/* Renewal Intelligence */}
                <td>{row.renewalDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Financial;