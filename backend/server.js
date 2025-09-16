const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

const formatHostnames = (nameServers) => {
  if (!nameServers || !Array.isArray(nameServers.hostNames)) {
    return '';
  }
  
  const hostnames = nameServers.hostNames.join(', ');
  return hostnames.length > 25 ? hostnames.substring(0, 22) + '...' : hostnames;
};

const extractDomainInfo = (whoisData) => {
  const registryData = whoisData.WhoisRecord?.registryData || {};
  const domainName = whoisData.WhoisRecord?.domainName || 'N/A';
  const registrar = registryData.registrarName || 'N/A';
  const registrationDate = registryData.createdDate || 'N/A';
  const expirationDate = registryData.expiresDate || 'N/A';
  const estimatedAge = whoisData.WhoisRecord?.estimatedDomainAge || 'N/A';
  const hostnames = formatHostnames(registryData.nameServers);

  return {
    domainName,
    registrar,
    registrationDate,
    expirationDate,
    estimatedAge,
    hostnames
  };
};

const extractContactInfo = (whoisData) => {
  const whoisRecord = whoisData.WhoisRecord || {};
  const registryData = whoisRecord.registryData || {};
  
  const registrant = registryData.registrant?.name || registryData.registrant?.organization || whoisRecord.registrant?.name || 'N/A';
  const technical = registryData.technicalContact?.name || registryData.technicalContact?.organization || whoisRecord.technicalContact?.name || 'N/A';
  const administrative = registryData.administrativeContact?.name || registryData.administrativeContact?.organization || whoisRecord.administrativeContact?.name || 'N/A';
  const email = registryData.registrant?.email || registryData.technicalContact?.email || registryData.administrativeContact?.email || whoisRecord.contactEmail || 'N/A';

  return {
    registrantName: registrant,
    technicalContactName: technical,
    administrativeContactName: administrative,
    contactEmail: email
  };
};

app.get('/api/whois/:domain', async (req, res) => {
  try {
    const { domain } = req.params;
    const { type } = req.query;
    
    if (!domain) {
      return res.status(400).json({ error: 'Domain name is required' });
    }

    if (!type || !['domain', 'contact'].includes(type)) {
      return res.status(400).json({ error: 'Type must be either "domain" or "contact"' });
    }

    const apiKey = process.env.WHOIS_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: 'WHOIS API key not configured' });
    }

    const whoisUrl = 'https://www.whoisxmlapi.com/whoisserver/WhoisService';
    const response = await axios.get(whoisUrl, {
      params: {
        apiKey: apiKey,
        domainName: domain,
        outputFormat: 'JSON'
      }
    });

    const whoisData = response.data;
    
    if (!whoisData.WhoisRecord) {
      return res.status(404).json({ error: 'Domain information not found' });
    }

    let result;
    if (type === 'domain') {
      result = extractDomainInfo(whoisData);
    } else {
      result = extractContactInfo(whoisData);
    }

    res.json(result);
  } catch (error) {
    console.error('Error fetching WHOIS data:', error.message);
    
    if (error.response?.status === 401) {
      return res.status(401).json({ error: 'Invalid API key' });
    }
    
    if (error.response?.status === 404) {
      return res.status(404).json({ error: 'Domain not found' });
    }
    
    res.status(500).json({ error: 'Failed to fetch domain information' });
  }
});

app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});