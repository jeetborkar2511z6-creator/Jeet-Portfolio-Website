const puppeteer = require('puppeteer');

(async () => {
  console.log("Launching browser...");
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  // Set a standard desktop viewport
  await page.setViewport({ width: 1440, height: 900 });

  console.log("Loading http://localhost:3000...");
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle2', timeout: 60000 });

  // Wait a moment for initial Hero animations
  await new Promise(resolve => setTimeout(resolve, 2000));

  console.log("Scrolling to trigger animations...");
  // Auto-scroll the page to trigger all GSAP scroll animations
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let totalHeight = 0;
      const distance = 100;
      const timer = setInterval(() => {
        const scrollHeight = document.body.scrollHeight;
        window.scrollBy(0, distance);
        totalHeight += distance;

        if (totalHeight >= scrollHeight) {
          clearInterval(timer);
          resolve();
        }
      }, 100);
    });
  });

  // Scroll back to top after triggering all animations
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise(resolve => setTimeout(resolve, 1000)); // wait for smooth scroll if any

  console.log("Generating PDF...");
  // Generate PDF
  await page.pdf({
    path: 'public/portfolio.pdf',
    format: 'A4',
    printBackground: true,
    margin: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
  });

  await browser.close();
  console.log("PDF successfully generated at public/portfolio.pdf");
})();
