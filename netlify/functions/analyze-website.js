const lighthouse = require('lighthouse');
const chromeLauncher = require('chrome-launcher');

exports.handler = async (event, context) => {
  // Handle CORS
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  try {
    const { url } = JSON.parse(event.body);
    
    if (!url) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'URL is required' })
      };
    }

    console.log(`🔍 Starting Lighthouse analysis for: ${url}`);

    // Launch Chrome
    const chrome = await chromeLauncher.launch({ 
      chromeFlags: ['--headless', '--no-sandbox', '--disable-gpu'] 
    });
    
    const options = {
      logLevel: 'info',
      output: 'json',
      onlyCategories: ['performance', 'seo', 'accessibility', 'best-practices'],
      port: chrome.port,
      throttling: {
        rttMs: 40,
        throughputKbps: 10240,
        cpuSlowdownMultiplier: 1,
        requestLatencyMs: 0,
        downloadThroughputKbps: 0,
        uploadThroughputKbps: 0
      }
    };

    // Run Lighthouse
    const runnerResult = await lighthouse(url, options);
    await chrome.kill();

    // Extract scores
    const { lhr } = runnerResult;
    const scores = {
      performance: Math.round((lhr.categories.performance?.score || 0) * 100),
      seo: Math.round((lhr.categories.seo?.score || 0) * 100),
      accessibility: Math.round((lhr.categories.accessibility?.score || 0) * 100),
      bestPractices: Math.round((lhr.categories['best-practices']?.score || 0) * 100)
    };

    // Extract issues from audits
    const issues = [];
    Object.values(lhr.audits).forEach(audit => {
      if (audit.score !== null && audit.score < 0.9 && audit.title) {
        issues.push({
          id: audit.id,
          title: audit.title,
          description: audit.description || '',
          score: Math.round(audit.score * 100),
          category: audit.category || 'other',
          severity: audit.score < 0.5 ? 'critical' : 'warning',
          element: audit.details?.selector || null,
          originalCode: audit.details?.snippet || null
        });
      }
    });

    // Extract performance metrics
    const metrics = {
      firstContentfulPaint: lhr.audits['first-contentful-paint']?.numericValue || 0,
      largestContentfulPaint: lhr.audits['largest-contentful-paint']?.numericValue || 0,
      cumulativeLayoutShift: lhr.audits['cumulative-layout-shift']?.numericValue || 0,
      totalBlockingTime: lhr.audits['total-blocking-time']?.numericValue || 0,
      speedIndex: lhr.audits['speed-index']?.numericValue || 0
    };

    // Calculate overall score
    const overallScore = Math.round(
      (scores.performance + scores.seo + scores.accessibility + scores.bestPractices) / 4
    );

    console.log(`✅ Lighthouse analysis complete for ${url}:`, {
      overallScore,
      performance: scores.performance,
      seo: scores.seo,
      accessibility: scores.accessibility,
      bestPractices: scores.bestPractices,
      issuesCount: issues.length
    });

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        url,
        overallScore,
        scores,
        issues,
        metrics,
        timestamp: Date.now(),
        success: true
      })
    };

  } catch (error) {
    console.error('Lighthouse analysis error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ 
        error: 'Analysis failed', 
        message: error.message,
        success: false
      })
    };
  }
};
