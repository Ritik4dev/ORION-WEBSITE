/**
 * Google Apps Script Web‑App endpoint that receives contact‑form data
 * from the website and appends it to a Google Sheet.
 *
 * 1️⃣ Deploy this script as a **Web App** (see documentation below).
 * 2️⃣ Set the `SPREADSHEET_ID` constant to the ID of the sheet you created.
 * 3️⃣ The script expects a JSON payload with the following fields:
 *    `name`, `email`, `org`, `type`, `message`.
 * 4️⃣ On success it returns `{ "status": "success" }` as JSON.
 */

// ---------------------------------------------------------------------
// Replace with the ID of the Google Sheet (the part after `/d/` in the URL).
// Example: https://docs.google.com/spreadsheets/d/1aBcD.../edit →
//          SPREADSHEET_ID = "1aBcD..."
// ---------------------------------------------------------------------
const SPREADSHEET_ID = "YOUR_SPREADSHEET_ID_HERE";

/**
 * Handles POST requests from the website.
 * @param {Object} e Event object containing the request data.
 * @return {GoogleAppsScript.Content.TextOutput} JSON response.
 */
function doPost(e) {
  try {
    // Parse the incoming JSON payload.
    const data = JSON.parse(e.postData.contents);

    // Basic validation – ensure required fields exist.
    const required = ["name", "email", "org", "type", "message"];
    for (const field of required) {
      if (!data[field]) {
        throw new Error(`Missing field: ${field}`);
      }
    }

    // Open the spreadsheet and target the first sheet.
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = ss.getSheets()[0];

    // Append a new row with a timestamp.
    const timestamp = new Date();
    const row = [
      timestamp,
      data.name,
      data.email,
      data.org,
      data.type,
      data.message,
    ];
    sheet.appendRow(row);

    // Return a success JSON response.
    return ContentService
      .createTextOutput(JSON.stringify({ status: "success" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    // Log the error for debugging and return a failure response.
    console.error('doPost error:', err);
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Optional GET handler – useful for quick health checks.
 */
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ status: "ready" }))
    .setMimeType(ContentService.MimeType.JSON);
}

