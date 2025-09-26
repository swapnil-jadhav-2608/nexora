const mongoose = require('mongoose');

const TechnographicsSchema = new mongoose.Schema({
  Category: String,
  Keyword: String,
  'Page URL': String,
  'Previous Date': String,
  'Latest Date': String,
  'Renewal Date': String
}, { _id: false });

const FirmographicsSchema = new mongoose.Schema({
  About: {
    'Company Name': String,
    Domain: String,
    Industry: String,
    'Full Time employees': Number
  },
  Location: {
    Address: String,
    City: String,
    Country: String
  }
}, { _id: false });

const FinancialDataSchema = new mongoose.Schema({
  Finance: {
    ID: String,
    'Investor Website': String,
    Exchange: String,
    'Date & Time': String,
    'Current Price': String,
    'Market Cap': String,
    'Total Revenue': String
  },
  Dividend: {
    'Dividend Rate': String,
    'Dividend Yield': String,
    'Date of Last Dividend': String,
    'Five Years Average Dividend Yield': String,
    Currency: String
  }
}, { _id: false });

const NTPSchema = new mongoose.Schema({
  Category: String,
  Technology: String,
  'Purchase Probability (%)': Number,
  'Purchase Prediction': String,
  'NTP Analysis': String
}, { _id: false });

const CompanySchema = new mongoose.Schema({
  'Company Name': String,
  Firmographics: [FirmographicsSchema],
  Technographics: [TechnographicsSchema],
  NTP: [NTPSchema],
  Financial_Data: FinancialDataSchema
}, { strict: false, collection: 'data' });

module.exports = mongoose.model('Company', CompanySchema);
