# Alt text for the Make demo screenshots

All images show demo data only. The two applicant rows are test entries with fictional example.com addresses.

- **make-scenario.png**: Make scenario "Integration Airtable, Email". A Fillout Forms trigger feeds an Airtable lookup and an "Applicant Outcome" router. The "No duplicate found" route sends a new-applicant email. The "Duplicate found" route updates the applicant, sends an existing-applicant email and deletes the extra Airtable record.
- **airtable-table.png**: Airtable table "Make Demo - Applicants" with Name, Email, Interest, Status and Submitted at columns. Two demo applicants, one row each, both with the status "New Booked".
- **airtable-status-field.png**: Settings for the Status single-select field in Airtable, with the options New Booked, No-show and Completed. The default value is New Booked.
- **fillout-form.png**: The demo Fillout application form as a visitor sees it, with empty Name, Email and Interest fields and a Submit button.
- **make-router-filters.png**: The two router filters in Make side by side. "No duplicate found" passes when the number of matching Airtable records equals 1. "Duplicate found" passes when it is greater than 1.
