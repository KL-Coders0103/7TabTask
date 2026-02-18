const puppeteer = require('puppeteer');
const mysql = require('mysql2/promise');

(async () => {

  // 🔥 1) Connect DB
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Kishulaksh@0103',
    database: 'mednet_db'
  });

  const [rows] = await connection.execute('SELECT * FROM prefix');

  // 🔥 2) Build HTML
  let tableRows = '';

  rows.forEach(r => {
    tableRows += `
      <tr>
        <td>${r.id}</td>
        <td>${r.prefix}</td>
        <td>${r.gender}</td>
        <td>${r.prefOf}</td>
      </tr>
    `;
  });

  const html = `
    <html>
      <body style="font-family: Arial;">
        <h1>Prefix Report</h1>
        <table border="1" cellpadding="5" width="100%">
          <tr>
            <th>ID</th>
            <th>Prefix</th>
            <th>Gender</th>
            <th>Pref Of</th>
          </tr>
          ${tableRows}
        </table>
      </body>
    </html>
  `;

  // 🔥 3) Puppeteer
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  await page.setContent(html);

  await page.pdf({
    path: 'report.pdf',
    format: 'A4'
  });

  await browser.close();
  await connection.end();

})();
