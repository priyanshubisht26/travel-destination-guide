EXPLORE UTTARAKHAND - PROJECT 9
Travel Destination Guide

HOW TO RUN
1. Extract the ZIP file.
2. Open index.html in a web browser (no installation required).
3. Use the navigation menu. Open an HTML file in VS Code or Notepad to read its source.

FILES:
index.html - Homepage, introductory hero, cards, gallery, map
destinations.html - Destination listing
mussoorie.html, nainital.html, rishikesh.html - Individual destination pages
itineraries.html - Day-by-day suggested plans
budget.html - HTML table comparing illustrative expenses
tips.html - Guidelines, packing list and season table
enquiry.html - Contact form with JavaScript validation
credits.html - Image credits
style.css - Shared CSS, layout and mobile responsive media queries
script.js - Enquiry validation, local storage, dropdown closing
images/ - Local photographs and illustrative map

IMPORTANT HTML TAGS
<!DOCTYPE html> declares HTML5. <html> contains the document.
<head> holds metadata, title and the CSS link. <body> contains visible elements.
<header>, <nav>, <main>, <section>, <article>, <footer> provide semantic structure.
<a href="..."> creates links. <img src="..." alt="..."> displays images.
<figure> and <figcaption> connect images with captions.
<h1>, <h2>, <h3> define headings. <p> defines a paragraph.
<ul>, <ol>, <li> make unordered and ordered lists.
<table>, <thead>, <tbody>, <tr>, <th>, <td>, <caption> create the budget table.
<form>, <label>, <input>, <select>, <option>, <textarea>, <button> create the enquiry form.
required makes a field compulsory; type="email" checks email format.
<link rel="stylesheet" href="style.css"> loads the shared CSS.
<script src="script.js"></script> loads JavaScript.

CSS
Class selectors style repeated elements. ID selectors target specific elements.
display: grid creates rows and columns. Flexbox aligns menu and footer.
padding is inner space; margin is outer space; border-radius rounds corners.
object-fit: cover displays photographs inside consistent card dimensions.
@media queries change the columns and navigation on small screens.

JAVASCRIPT
getElementById finds an HTML element by its unique id.
addEventListener listens for submit/click events.
preventDefault prevents default form reload.
.value obtains input values; trim removes extra whitespace.
if statements check all required details and the email regular expression.
localStorage.setItem stores the valid sample enquiry locally.
JSON.stringify converts an object to text for storage.
textContent shows safe plain-text messages on the page.
reset clears the form; removeItem clears the saved demo enquiry.
The form does not send email or data to a server; it stores sample details locally.
The cost values and suggested seasons are illustrative; map is a schematic.

PROJECT DEMO: Open home, navigate to any destination, show gallery, budgets and seasons, enter an invalid email, then correct sample details and submit, then clear saved enquiry. Resize the browser to show responsive columns.
