// server.js
const express = require('express');
const axios = require('axios');
const { v4: uuidv4 } = require('uuid');
require('dotenv').config();

const app = express();
app.use(express.json());

// Load from .env or config
const WISE_API_BASE = process.env.WISE_API_BASE || 'https://api.sandbox.wise.com'; // or production
const WISE_API_TOKEN = process.env.WISE_API_TOKEN;
const PROFILE_ID = process.env.WISE_PROFILE_ID;  // your Wise profile id

const axiosWise = axios.create({
  baseURL: WISE_API_BASE,
  headers: {
    'Authorization': `Bearer ${WISE_API_TOKEN}`,
    'Content-Type': 'application/json'
  }
});

// Endpoint to create transfer based on user input
app.post('/api/send-money', async (req, res) => {
  try {
    const { sourceCurrency, targetCurrency, amount, recipient } = req.body;
    // recipient: { name, bank details (IBAN / SWIFT / account number depending), address, currency, ... }
    
    // 1. Create Quote
    const quoteResp = await axiosWise.post(`/v3/profiles/${PROFILE_ID}/quotes`, {
      profile: PROFILE_ID,
      sourceCurrency,
      targetCurrency,
      sourceAmount: amount,
    });
    const quote = quoteResp.data;
    console.log('Quote:', quote);
    
    // 2. Create Recipient
    const recipientResp = await axiosWise.post(`/v1/accounts`, {
      currency: recipient.currency,
      type: recipient.type,       // e.g. 'iban' or 'swift'
      profile: PROFILE_ID,
      accountHolderName: recipient.name,
      legalType: recipient.legalType || 'PRIVATE',  // or BUSINESS
      details: recipient.details,  // e.g. { IBAN: '...', or accountNumber + swiftCode + bank details }
    });
    const recipientAccount = recipientResp.data;
    console.log('Recipient account:', recipientAccount);
    
    // 3. Create Transfer
    const transferResp = await axiosWise.post(`/v3/profiles/${PROFILE_ID}/transfers`, {
      targetAccount: recipientAccount.id,
      quoteUuid: quote.id,
      customerTransactionId: uuidv4(),
      details: {
        reference: req.body.reference || "Payment via MySite",
      }
    });
    const transfer = transferResp.data;
    console.log('Transfer:', transfer);
    
    // 4. Fund the Transfer
    const paymentResp = await axiosWise.post(`/v3/profiles/${PROFILE_ID}/transfers/${transfer.id}/payments`, {
      type: 'BALANCE'  // or another funding method if you support it
    });
    const payment = paymentResp.data;
    console.log('Payment:', payment);
    
    if (payment.status === 'COMPLETED') {
      res.json({ success: true, transfer, payment });
    } else {
      res.status(500).json({ success: false, error: payment });
    }
    
  } catch (err) {
    console.error('Error sending money via Wise:', err.response?.data || err.message);
    res.status(500).json({ success: false, error: err.response?.data || err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
