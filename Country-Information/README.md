# Country Information

A responsive country information web application built with HTML, CSS, and JavaScript. Users can search for a country and view details such as its flag, capital, population, region, subregion, currency, languages, and time zones.

## Features

- Search countries by name
- Display the national flag
- Show common and official country names
- View capital, population, region, and subregion
- View supported currencies and languages
- Display country time zones
- Responsive layout for mobile and desktop
- Loading and error states

## Technologies Used

- HTML5
- CSS3
- JavaScript
- REST Countries API

## Project Structure

```text
Country-Information/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Getting Started

1. Open the `Country-Information` folder.
2. Open `index.html` in a browser.
3. Enter a country name, such as **India**, **Japan**, or **France**.
4. Click the **Search** button to view the country information.

For the best development experience, run the project using a local server:

```bash
# From the Country-Information folder
python -m http.server 8000
```

Then open `http://localhost:8000` in a browser.

## API

This project uses the REST Countries API:

```text
https://restcountries.com/v3.1/name/{country-name}
```

Example:

```text
https://restcountries.com/v3.1/name/India
```

An internet connection is required to fetch live country data.
