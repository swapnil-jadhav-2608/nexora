import React, { useState } from 'react';

const Technographics = () => {
  const [filters, setFilters] = useState({
    companyName: '',
    region: '',
    industry: '',
    employeeSize: '',
    technology: '',
    category: ''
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
        <div className="filter-group">
          <label>Company Name</label>
          <select 
            value={filters.companyName}
            onChange={(e) => handleFilterChange('companyName', e.target.value)}
          >
            <option value="">All</option>
            <option value="TechCorp">TechCorp</option>
            <option value="InnovateX">InnovateX</option>
            <option value="DataFlow">DataFlow</option>
          </select>
        </div>
        
        <div className="filter-group">
          <label>Region</label>
          <select 
            value={filters.region}
            onChange={(e) => handleFilterChange('region', e.target.value)}
          >
            <option value="">All</option>
            <option value="North America">North America</option>
            <option value="Europe">Europe</option>
            <option value="Asia Pacific">Asia Pacific</option>
          </select>
        </div>
        
        <div className="filter-group">
          <label>Industry</label>
          <select 
            value={filters.industry}
            onChange={(e) => handleFilterChange('industry', e.target.value)}
          >
            <option value="">All</option>
            <option value="Software">Software</option>
            <option value="Marketing">Marketing</option>
            <option value="Data Services">Data Services</option>
          </select>
        </div>
        
        <div className="filter-group">
          <label>Employee Size</label>
          <select 
            value={filters.employeeSize}
            onChange={(e) => handleFilterChange('employeeSize', e.target.value)}
          >
            <option value="">All</option>
            <option value="100-500">100-500</option>
            <option value="500-1000">500-1000</option>
            <option value="1000+">1000+</option>
          </select>
        </div>
        
        <div className="filter-group">
          <label>Technology</label>
          <select 
            value={filters.technology}
            onChange={(e) => handleFilterChange('technology', e.target.value)}
          >
            <option value="">All</option>
            <option value="Data Insights">Data Insights</option>
            <option value="Campaign Manager">Campaign Manager</option>
            <option value="Customer Hub">Customer Hub</option>
          </select>
        </div>
        
        <div className="filter-group">
          <label>Category</label>
          <select 
            value={filters.category}
            onChange={(e) => handleFilterChange('category', e.target.value)}
          >
            <option value="">All</option>
            <option value="Analytics">Analytics</option>
            <option value="Marketing Automation">Marketing Automation</option>
            <option value="CRM">CRM</option>
          </select>
        </div>
      </div>
      
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Company Name</th>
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
