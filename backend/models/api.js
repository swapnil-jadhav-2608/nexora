const express = require('express');
const router = express.Router();
const Company = require('../models/Company');

// @route   GET /api/ntp
// @desc    Get NTP data for all companies
// @access  Public
router.get('/ntp', async (req, res) => {
  try {
    // Fetch all documents and return the necessary fields.
    const companies = await Company.find({}, { 'Company Name': 1, NTP: 1, Firmographics: 1, Technographics: 1, _id: 0 });

    // We need to flatten the data to match the structure your frontend expects.
    const ntpData = companies.flatMap(company =>
      // Added optional chaining ?. to prevent errors if NTP is missing
      company.NTP?.map(ntpItem => ({
        companyName: company['Company Name'],
        domain: company.Firmographics?.[0]?.About?.Domain || 'N/A',
        category: ntpItem.Category,
        technology: ntpItem.Technology,
        purchaseProbability: ntpItem['Purchase Probability (%)'],
        purchasePrediction: ntpItem['Purchase Prediction'],
        ntpAnalysis: ntpItem['NTP Analysis'],
        // These dates are in the Technographics section, so we'll find a match or use placeholders.
        latestDetectedDate: company.Technographics?.find(t => t.Keyword === ntpItem.Technology)?.['Latest Date'] || 'N/A',
        previousDetectedDate: company.Technographics?.find(t => t.Keyword === ntpItem.Technology)?.['Previous Date'] || 'N/A'
      })) || [] // Return an empty array if company.NTP is null/undefined
    );

    res.json(ntpData);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET /api/technographics
// @desc    Get Technographics data for all companies
// @access  Public
router.get('/technographics', async (req, res) => {
  try {
    const companies = await Company.find({}, { 'Company Name': 1, Firmographics: 1, Technographics: 1, _id: 0 });

    const technographicsData = companies.flatMap(company => {
      const firmographics = company.Firmographics?.[0] || {};
      const about = firmographics.About || {};
      const location = firmographics.Location || {};

      // Added optional chaining ?. to prevent errors if Technographics is missing
      return company.Technographics?.map(techItem => ({
        companyName: company['Company Name'],
        region: location.Country || 'N/A',
        industry: about.Industry || 'N/A',
        employeeSize: about['Full Time employees'] || 'N/A',
        category: techItem.Category,
        technology: techItem.Keyword,
        domain: about.Domain || 'N/A',
        previousDetectedDate: techItem['Previous Date'] || 'N/A',
        latestDetectedDate: techItem['Latest Date'] || 'N/A',
        renewalDate: techItem['Renewal Date'] || 'N/A'
      })) || []; // Return an empty array if company.Technographics is null/undefined
    });

    res.json(technographicsData);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET /api/financial
// @desc    Get Financial data for all companies
// @access  Public
router.get('/financial', async (req, res) => {
  try {
    const companies = await Company.find({}, { 'Company Name': 1, Firmographics: 1, Financial_Data: 1, _id: 0 });

    const financialData = companies.map(company => {
      const firmographics = company.Firmographics?.[0] || {};
      const about = firmographics.About || {};
      const location = firmographics.Location || {};
      const finance = company.Financial_Data?.Finance || {};

      // CORRECTED: Removed the redundant parentheses around the returned object
      return {
        companyName: company['Company Name'],
        domain: about.Domain || 'N/A',
        industry: about.Industry || 'N/A',
        fullTimeEmployees: about['Full Time employees'] || 'N/A',
        exchange: finance.Exchange || 'N/A',
        address: location.Address || 'N/A', // Note: 'Address' is not in the Firmographics schema
        city: location.City || 'N/A', // Note: 'City' is not in the Firmographics schema
        country: location.Country || 'N/A',
        marketCap: finance['Market Cap'] || 'N/A',
        totalRevenue: finance['Total Revenue'] || 'N/A',
        // Add other fields as needed by your Financial.jsx table
      };
    });

    res.json(financialData);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;