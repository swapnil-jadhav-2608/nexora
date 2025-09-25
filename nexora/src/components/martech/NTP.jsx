import React, { useState } from 'react';

const NTP = () => {
  const [filters, setFilters] = useState({
    companyName: '',
    technology: '',
    purchasePrediction: '',
    category: ''
  });

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({ ...prev, [filterName]: value }));
  };

  const tableData = [
    {
      companyName: 'TechCorp',
      category: 'Analytics',
      technology: 'Data Insights',
      domain: 'techcorp.com',
      latestDetectedDate: '2023-05-15',
      previousDetectedDate: '2023-04-10',
      purchaseProbability: 75,
      purchasePrediction: 'High',
      ntpAnalysis: 'Strong interest in upgrading'
    },
    {
      companyName: 'InnovateX',
      category: 'Marketing Automation',
      technology: 'Campaign Manager',
      domain: 'innovatex.com',
      latestDetectedDate: '2023-05-10',
      previousDetectedDate: '2023-03-22',
      purchaseProbability: 45,
      purchasePrediction: 'Medium',
      ntpAnalysis: 'Evaluating options'
    },
    {
      companyName: 'DataFlow',
      category: 'CRM',
      technology: 'Customer Hub',
      domain: 'dataflow.com',
      latestDetectedDate: '2023-05-01',
      previousDetectedDate: '2023-02-15',
      purchaseProbability: 90,
      purchasePrediction: 'Very High',
      ntpAnalysis: 'Ready to purchase'
    }
  ];

  const filteredData = tableData.filter(row => {
    return Object.keys(filters).every(key => {
      if (!filters[key]) return true;
      return row[key] === filters[key];
    });
  });

  return (
    <div className="ntp-container">
      <h2>NTP</h2>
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
          <label>Purchase Prediction</label>
          <select 
            value={filters.purchasePrediction}
            onChange={(e) => handleFilterChange('purchasePrediction', e.target.value)}
          >
            <option value="">All</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Very High">Very High</option>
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
              <th>Domain</th> {/* Domain column remains */}
              <th>Category</th>
              <th>Technology</th>
              <th>Latest Detected Date</th>
              <th>Previous Detected Date</th>
              <th>Purchase Probability (%)</th>
              <th>Purchase Prediction</th>
              <th>NTP Analysis</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((row, index) => (
              <tr key={index}>
                <td>{row.companyName}</td>
                <td>{row.domain}</td> {/* Domain column */}
                <td>{row.category}</td>
                <td>{row.technology}</td>
                <td>{row.latestDetectedDate}</td>
                <td>{row.previousDetectedDate}</td>
                <td>{row.purchaseProbability}</td>
                <td>{row.purchasePrediction}</td>
                <td>{row.ntpAnalysis}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default NTP;
