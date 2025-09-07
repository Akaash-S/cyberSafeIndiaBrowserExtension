// Extension popup functionality
document.addEventListener('DOMContentLoaded', function() {
  const urlInput = document.getElementById('urlInput');
  const scanButton = document.getElementById('scanButton');
  const scanCurrentButton = document.getElementById('scanCurrent');
  const openDashboardButton = document.getElementById('openDashboard');
  const loading = document.getElementById('loading');
  const result = document.getElementById('result');
  const resultTitle = document.getElementById('resultTitle');
  const resultDetails = document.getElementById('resultDetails');
  const totalScans = document.getElementById('totalScans');
  const safeScans = document.getElementById('safeScans');
  const threatScans = document.getElementById('threatScans');

  // Load stats from storage
  function loadStats() {
    chrome.storage.local.get(['dailyStats'], function(result) {
      const stats = result.dailyStats || { total: 0, safe: 0, threats: 0 };
      totalScans.textContent = stats.total;
      safeScans.textContent = stats.safe;
      threatScans.textContent = stats.threats;
    });
  }

  // Update stats after scan
  function updateStats(status) {
    chrome.storage.local.get(['dailyStats'], function(result) {
      const stats = result.dailyStats || { total: 0, safe: 0, threats: 0 };
      stats.total += 1;
      if (status === 'safe') {
        stats.safe += 1;
      } else if (status === 'threat' || status === 'malicious') {
        stats.threats += 1;
      }
      
      chrome.storage.local.set({ dailyStats: stats }, function() {
        totalScans.textContent = stats.total;
        safeScans.textContent = stats.safe;
        threatScans.textContent = stats.threats;
      });
    });
  }

  // Get current tab URL and load stats
  chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
    if (tabs[0]) {
      urlInput.value = tabs[0].url;
    }
  });
  
  // Load initial stats
  loadStats();

  // Real API scan function
  async function performScan(url) {
    try {
      const response = await fetch('https://cybersafeindiabackend-1.onrender.com/api/scan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url: url.trim() }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      return {
        status: data.status || 'safe',
        title: data.title || 'Scan Complete',
        details: data.details || 'URL has been analyzed for security threats.',
        confidence: data.confidence
      };
    } catch (error) {
      console.error('Scan error:', error);
      throw error;
    }
  }

  // Show/hide loading state
  function showLoading(show) {
    if (show) {
      loading.classList.add('show');
      scanButton.disabled = true;
      scanButton.textContent = 'Scanning...';
    } else {
      loading.classList.remove('show');
      scanButton.disabled = false;
      scanButton.textContent = 'Scan URL';
    }
  }

  // Show result
  function showResult(status, title, details) {
    resultTitle.textContent = title;
    resultDetails.textContent = details;
    
    // Remove existing status classes
    result.classList.remove('safe', 'suspicious', 'malicious', 'threat', 'error');
    
    // Add new status class
    if (status !== 'error') {
      result.classList.add(status);
    }
    
    result.classList.add('show');
  }

  // Hide result
  function hideResult() {
    result.classList.remove('show');
  }

  // Main scan URL function
  async function scanURL(url) {
    if (!url) {
      showResult('error', 'Please enter a URL', '');
      return;
    }

    // Validate URL
    try {
      new URL(url);
    } catch {
      showResult('error', 'Invalid URL format', '');
      return;
    }

    showLoading(true);
    hideResult();

    try {
      // Call the real API endpoint
      const result = await performScan(url);
      showResult(result.status, result.title, result.details);
      updateStats(result.status);
    } catch (error) {
      showResult('error', 'Scan failed', 'Unable to scan the URL. Please try again.');
    } finally {
      showLoading(false);
    }
  }

  // Event listeners
  scanButton.addEventListener('click', () => {
    scanURL(urlInput.value);
  });

  scanCurrentButton.addEventListener('click', () => {
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
      if (tabs[0]) {
        scanURL(tabs[0].url);
      }
    });
  });

  openDashboardButton.addEventListener('click', () => {
    chrome.tabs.create({url: 'https://cybersafe-india.vercel.app/dashboard'});
  });

  // Allow Enter key to trigger scan
  urlInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      scanURL(urlInput.value);
    }
  });

  // Auto-focus URL input
  urlInput.focus();
});
