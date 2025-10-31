# Angular World Map API Viewer
This project displays an interactive SVG world map using Angular. When a user clicks on
a country, the selected country highlights and live country information is retrieved from
the World Bank API and shown in the UI. 

The Project demonstrates:

- Angular standalone components and routing
- Custom directive for SVG interaction and highlighting 
- HTTPClient service for API data retrieval
- Clean, framework-only approach (no external libraries)
- Practical event binding and data binding in Angular

## Features
- Clickable SVG world map
- Country highlighting on clicks
- API request via Angular service
- Two-column layout (map + country details)
- Angular-only solution
- Simple, maintainable file structure

## Technologies 

| Tool | Version |
| ------ | ------ |
|    Angular CLI    |   20.1.6     |
|    Node    |    v18+    |
|    API     | World Bank API |
| Language | Typescript, HTML, CSS |


## Running the Project
Install dependencies:


`npm install`

Start the development server:

`ng serve --open`

The app will open at:

`http://localhost:4200`

## Project structure

Key files:

| File | Purpose |
| ------ | ------ |
|    world.ts    |    Main map logic & UI state    |
|     world.html   |    Map + country info layout    |
| country-lookup.ts | API service |
| svg-country-select.ts | Handles SVG click events & highlighting |
| app.routes.ts | Routing and default redirect |

## API Output Fields

The application displays:

- Country Name
- Capital
- Region
- Income level
- Lending type 
- Admin region 

All data is retrieved from the World Bank API.

## Future Enhancements
- Display additional economic indicators
- Deploy to a hosting service

## License 

MIT License. Open to collaboration and contributions.

## WGU Student ID:

011220255




