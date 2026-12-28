# India Rental Housing Survey

A React app for collecting and exploring survey responses about renting in India: rent levels, affordability, price increases and how fair tenants feel the process is.

**Live demo:** https://ansh191124.github.io/survey_Form/

## Features

- Survey form covering location, tenant profile, rent and rental experience
- Dashboard with summary figures
- Filters by state, city, age group, income and accommodation type
- Import responses from a CSV file, and export the filtered results

## Tech stack

React 19, Tailwind CSS, Papa Parse, Create React App

## Run it locally

```bash
git clone https://github.com/Ansh191124/survey_Form.git
cd survey_Form
npm install
npm start
```

## Known limitation

There is no backend. Responses stay in memory and are lost when the page is refreshed, so export them to CSV first.
