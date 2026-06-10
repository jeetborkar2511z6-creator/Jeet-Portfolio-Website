const PDFDocument = require('pdfkit');
const fs = require('fs');

// Create a document
const doc = new PDFDocument();

// Pipe its output somewhere, like to a file or HTTP response
// See below for browser usage
doc.pipe(fs.createWriteStream('public/portfolio.pdf'));

// Add text and formatting
doc
  .fontSize(36)
  .text('Jeet Borkar', { align: 'center' })
  .moveDown();

doc
  .fontSize(20)
  .fillColor('gray')
  .text('AI Developer • Creative Designer • Future Builder', { align: 'center' })
  .moveDown(2);

doc
  .fontSize(14)
  .fillColor('black')
  .text('I build futuristic digital experiences, modern websites, and AI-powered interfaces.', {
    align: 'center',
  })
  .moveDown(2);

doc.fontSize(18).text('Links:', { underline: true }).moveDown();

doc
  .fontSize(14)
  .fillColor('blue')
  .text('Email: jeet@example.com', { link: 'mailto:jeet@example.com' })
  .moveDown()
  .text('GitHub: https://github.com', { link: 'https://github.com' })
  .moveDown()
  .text('LinkedIn: https://linkedin.com', { link: 'https://linkedin.com' });

// Finalize PDF file
doc.end();
console.log("PDF generated successfully at public/portfolio.pdf");
