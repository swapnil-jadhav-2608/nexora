import React, { useState } from 'react';

const Technographics = () => {
  const [filters, setFilters] = useState({
    companyName: '',
    region: '',
    industry: '',
    employeeSize: '',
    technology: '',
    category: '',
    domain: ''  // Added domain filter
  });
  const [searchTerm, setSearchTerm] = useState('');

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({ ...prev, [filterName]: value }));
  };

  const handleDownloadCSV = () => {
    const headers = Object.keys(tableData[0]).join(',');
    const rows = tableData.map(row => Object.values(row).join(',')).join('\n');
    const csvContent = "data:text/csv;charset=utf-8," + headers + "\n" + rows;
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "technographics_data.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const tableData = [
    {
      companyName: 'TechCorp',
      region: 'North America',
      industry: 'Software',
      employeeSize: '500-1000',
      category: 'Analytics',
      technology: 'Data Insights',
      domain: 'techcorp.com',
      previousDetectedDate: '2023-04-10',
      latestDetectedDate: '2023-05-15',
      renewalDate: '2024-05-15'
    },
    {
      companyName: 'InnovateX',
      region: 'Europe',
      industry: 'Marketing',
      employeeSize: '100-500',
      category: 'Marketing Automation',
      technology: 'Campaign Manager',
      domain: 'innovatex.com',
      previousDetectedDate: '2023-03-22',
      latestDetectedDate: '2023-05-10',
      renewalDate: '2024-05-10'
    },
    {
      companyName: 'DataFlow',
      region: 'Asia Pacific',
      industry: 'Data Services',
      employeeSize: '1000+',
      category: 'CRM',
      technology: 'Customer Hub',
      domain: 'dataflow.com',
      previousDetectedDate: '2023-02-15',
      latestDetectedDate: '2023-05-01',
      renewalDate: '2024-05-01'
    }
  ];

  const filteredData = tableData.filter(row => {
    const filterMatches = Object.keys(filters).every(key => {
      if (!filters[key]) return true;
      return row[key] === filters[key];
    });

    const searchMatches = Object.values(row).some(value =>
      String(value).toLowerCase().includes(searchTerm.toLowerCase())
    );

    return filterMatches && searchMatches;
  });

  return (
    <div className="technographics-container">
      <div className="header-actions">
        <h2>Technographics</h2>
        <div className="actions-right">
          <div className="search-bar">
            <input 
              type="text" 
              placeholder="Search..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <span className="search-icon">🔍</span>
          </div>
          <button className="download-csv-button" onClick={handleDownloadCSV}>
            Download CSV
          </button>
        </div>
      </div>

      <div className="section-subtle-divider" />
      <div className="filters">
        {/* Other filters remain the same */}

        <div className="filter-group">
          <label>Domain</label>
          <select 
            value={filters.domain}
            onChange={(e) => handleFilterChange('domain', e.target.value)}
          >
            <option value="">All</option>
            <option value="techcorp.com">techcorp.com</option>
            <option value="innovatex.com">innovatex.com</option>
            <option value="dataflow.com">dataflow.com</option>
          </select>
        </div>
      </div>
      
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Company Name</th>
              <th>Domain</th> {/* Added column */}
              <th>Region</th>
              <th>Industry</th>
              <th>Employee Size</th>
              <th>Category</th>
              <th>Technology</th>
              <th>Previous Detected Date</th>
              <th>Latest Detected Date</th>
              <th>Renewal Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((row, index) => (
              <tr key={index}>
                <td>{row.companyName}</td>
                <td>{row.domain}</td> {/* Added column */}
                <td>{row.region}</td>
                <td>{row.industry}</td>
                <td>{row.employeeSize}</td>
                <td>{row.category}</td>
                <td>{row.technology}</td>
                <td>{row.previousDetectedDate}</td>
                <td>{row.latestDetectedDate}</td>
                <td>{row.renewalDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Technographics;
