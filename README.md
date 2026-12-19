# Explore Uttarakhand | Travel Destination Guide

**Course:** Introduction to Web Design  
**Problem Statement:** Project 9 – Travel Destination Guide

## Project overview

Explore Uttarakhand is a responsive, multi-page travel guide for visitors interested in exploring Mussoorie, Nainital and Rishikesh. It brings together information about tourist attractions, local food, culture, accommodation, travel seasons, sample itineraries and estimated travel expenses in one place.

**Live website:** [Explore Uttarakhand](https://priyanshubisht26.github.io/travel-destination-guide/)

## Features

- Homepage and destination listing with working navigation.
- Individual destination pages for Mussoorie, Nainital and Rishikesh.
- Photo galleries with captions and an illustrative location map.
- Attractions, local food, cultural highlights and sample accommodation options.
- Suggested itineraries, budget comparison tables, suitable travel seasons and packing lists.
- Enquiry form with required-field checks, email-format validation and success/error feedback.
- Responsive layouts for desktop, tablet and mobile screens.
- Shared navigation and links back to the homepage.

## Technologies used

| Technology | Purpose |
| --- | --- |
| HTML5 | Page structure, semantic sections, links, images, lists, tables and forms |
| CSS3 | Colours, typography, Flexbox, CSS Grid, spacing and responsive media queries |
| JavaScript | Form validation, dropdown behaviour, demo browser storage and optional URL-tracking cleanup |
| GitHub Pages | Static website hosting |

## Project structure

```text
travel-destination-guide/
├── index.html          # Homepage
├── destinations.html   # Destination listing
├── mussoorie.html      # Mussoorie guide
├── nainital.html       # Nainital guide
├── rishikesh.html      # Rishikesh guide
├── itineraries.html    # Sample travel plans
├── budget.html         # Estimated travel costs
├── tips.html           # Guidelines, seasons and packing list
├── enquiry.html        # Enquiry form
├── credits.html        # Photograph sources and licenses
├── style.css           # Shared website styles
├── script.js           # JavaScript functionality
└── images/            # Destination photographs and illustrative maps
```

## How to run locally

### Option 1: Download the source code

1. On GitHub, select **Code → Download ZIP**.
2. Extract the downloaded folder.
3. Open the folder in Visual Studio Code.
4. Open `index.html` in a browser. For a local development server, use the Live Server extension in VS Code and select **Open with Live Server**.

### Option 2: Clone with Git

```bash
git clone https://github.com/priyanshubisht26/travel-destination-guide.git
cd travel-destination-guide
code .
```

Open `index.html` using Live Server or a browser. No npm packages, backend server or database installation is required.

## How to demonstrate the project

1. Open the homepage and use the navigation menu to visit each destination.
2. Explore the attraction descriptions, photo galleries and location illustration.
3. Compare sample travel plans and budgets, and read the visitor guidelines.
4. Open the enquiry page and try missing details, an invalid email address and valid sample details.
5. Clear the saved demo enquiry.
6. Resize the browser to see how the layout adapts to smaller screens.

## Notes and limitations

- This is an academic static website. The enquiry form validates the inputs and saves demonstration information in the browser using `localStorage`. It does not send email or submit details to a server.
- Budgets, accommodation costs and suggested travel seasons are sample information, not live prices or forecasts.
- Location illustrations are not geographically accurate navigation maps.
- Image sources and license information are listed on the [Photo credits page](https://priyanshubisht26.github.io/travel-destination-guide/credits.html).

