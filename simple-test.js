#!/usr/bin/env node

const axios = require('axios');

const BASE_URL = 'http://localhost:3000';

// Colors for console output
const colors = {
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  reset: '\x1b[0m'
};

function log(color, message) {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

async function showAllUsers() {
  log('cyan', '🎯 Simple SQL Injection Test: Extract All Users');
  log('cyan', '===============================================');
  
  const payloads = [
    "' OR '1'='1",
    "' OR 1=1 --",
    "' OR 'x'='x"
  ];
  
  for (const payload of payloads) {
    try {
      log('yellow', `\n🔍 Testing payload: ${payload}`);
      const url = `${BASE_URL}/users?search=${encodeURIComponent(payload)}`;
      log('blue', `URL: ${url}`);
      
      const response = await axios.get(url);
      log('green', `✅ Success! Found ${response.data.length} users:`);
      console.log(JSON.stringify(response.data, null, 2));
      
    } catch (error) {
      if (error.response) {
        log('red', `❌ Error: ${error.response.status} - ${error.response.data}`);
      } else {
        log('red', `❌ Network Error: ${error.message}`);
      }
    }
  }
  
  log('cyan', '\n🛡️  Testing Secure Endpoint (Should NOT show all users)');
  log('cyan', '=====================================================');
  
  try {
    log('yellow', `\n🔍 Testing secure endpoint with: ' OR '1'='1`);
    const url = `${BASE_URL}/users-safe?search=${encodeURIComponent("' OR '1'='1")}`;
    log('blue', `URL: ${url}`);
    
    const response = await axios.get(url);
    log('green', `✅ Secure endpoint result: ${response.data.length} users (should be 0)`);
    console.log(JSON.stringify(response.data, null, 2));
    
  } catch (error) {
    if (error.response) {
      log('red', `❌ Error: ${error.response.status} - ${error.response.data}`);
    } else {
      log('red', `❌ Network Error: ${error.message}`);
    }
  }
  
  log('magenta', '\n📝 Explanation:');
  log('yellow', '• Vulnerable endpoint: Returns ALL users when injected with OR conditions');
  log('yellow', '• Secure endpoint: Treats the entire string as a literal search term');
  log('yellow', '• This demonstrates why parameterized queries are essential!');
}

showAllUsers().catch(console.error);
