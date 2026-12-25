/* ------------------------------------------------------------------
   YOUR PROJECTS. This is the only file you need to edit to change work.

   Reorder:  move a whole { ... } block up or down.
   Feature:  the first visible project gets the large card.
   Number:   stat is the big number on the card. Leave value as "" to skip it.
   Slider:   compare puts a before and after slider on the project page. See the
             Los Angeles project. Both pictures must be the same size.
   Live map: a link labeled "Open the live map" also becomes a button on the card.
   Hide:     set show: false. Set it back to true when it is ready.
   Swap art: put the picture in the img folder and change its file name here.
   Cards:    pictures are never cropped. 1500 x 1000 fills the card best, and
             a map without its title or legend reads best at that size.
   Add:      copy the blank template at the bottom.
   Skip:     leave any field as "" or [] and that part disappears.
   ------------------------------------------------------------------ */

const PROJECTS = [

  {
    id: "food-access",
    show: true,
    title: "Who can walk to a grocery store in Philadelphia?",
    stat: { value: "55%", label: "of Philadelphians live within a 10-minute walk of a grocery store" },
    summary: "Enter an address to see what’s nearby, or click any of 143 stores and 34 farmers markets to see the area it covers.",
    context: "Web Mapping and Map Servers, spring 2026",
    tools: ["Mapbox GL JS", "Turf.js", "JavaScript", "Python", "Census data"],
    cardImage: "card-food.jpg",
    images: [
      { file: "food-walk.jpg", alt: "Web map of Philadelphia with 5, 10 and 15 minute walking areas around each grocery store", caption: "Areas within a 5, 10 or 15 minute walk of a grocery store." },
      { file: "food-near.jpg", alt: "Map of West Philadelphia with three shaded walking areas around an address and a list of nearby stores", caption: "Stores near an address, listed by walking time." },
      { file: "food-sites.jpg", alt: "Map of Philadelphia with five numbered spots outside the 15-minute walking areas", caption: "Five spots where a new grocery store could help most." }
    ],
    links: [
      { label: "Open the live map", url: "https://maximilianwaechter.github.io/web_maping_final/" },
      { label: "View the code", url: "https://github.com/maximilianwaechter/web_maping_final" }
    ],
    question: "Which parts of Philadelphia are out of easy reach of fresh food, and where could new stores help?",
    findings: "About 313,000 people live more than a 15-minute walk from a grocery store. Stores at the five suggested spots could be close to about 91,000 of them.",
    methods: [
      "Built 5, 10 and 15 minute travel areas for walking, cycling and driving.",
      "Combined those areas in the browser with Turf.js to show what is covered and what is not.",
      "Estimated the people and poverty level inside each area from census blocks."
    ],
    data: "Grocery store and farmers market locations, the city boundary, and census population and poverty data.",
    limits: "Travel time is only one part of access. The map does not cover prices, food quality, transit or how safe a walk feels, and the list leaves out corner stores, big-box stores and grocers that couldn’t be confirmed as open."
  },

  {
    id: "campus-mood",
    show: true,
    title: "Campus Mood Index: how students feel about 50 places at Temple",
    stat: { value: "28 to 91", label: "range of mood scores, out of 100, across 50 campus stops" },
    summary: "My capstone: 41 students rated campus spaces while standing in them. Green, quiet spots scored highest, and transit entrances scored lowest.",
    context: "Capstone with Temple FIRM Space Management, presented at GIS Day 2026",
    tools: ["ArcGIS Pro", "Survey123", "R", "lme4", "OpenStreetMap"],
    cardImage: "card-campus.svg",
    images: [
      { file: "campus-mood.jpg", alt: "Map of 50 survey stops around Temple University's main campus, colored by mood score", caption: "Average mood score at each stop, from 0 to 100." },
      { file: "campus-categories.jpg", alt: "Box plot of mood scores for stops staff labeled Invest, Baseline and Showcase", caption: "Students agreed with staff on the showcase spaces, but not on the rest. Stop 15 is Mazur Grass Roof, and stop 1 is the Susquehanna SEPTA entrance." },
      { file: "campus-factors.jpg", alt: "Chart comparing ratings at stops with the best and worst place quality and crime exposure", caption: "Ratings at stops with high and low crime exposure and place quality." },
      { file: "campus-gis-day.jpg", alt: "Max Waechter at a podium presenting a slide titled How each stop was measured to a full room", caption: "Presenting the project at GIS Day 2026, on how I measured each stop." }
    ],
    links: [],
    question: "Which campus spaces do students rate well or poorly, what explains it, and do they agree with what staff expected?",
    findings: "Mazur Grass Roof scored 91 of 100, and the Susquehanna SEPTA entrance scored 28. Two groups of conditions explained most of the difference between stops. Places with more trees, campus lights and nearby food, and less litter, were rated cleaner. Busier streets with more reported crime, farther from Regional Rail and parking, were rated less safe and less relaxing.",
    methods: [
      "Designed a Survey123 walk of 10 routes with 5 stops each, and collected 204 stop ratings in September and October 2026.",
      "Measured 18 map layers around each stop, including trees, lights, litter, crime and walking distance to food.",
      "Combined five ratings into one 0 to 100 score, using weights I chose: 30% safe, 20% clean, 20% relaxing, 15% attractive and 15% welcome.",
      "Used factor analysis and mixed models in R to link the ratings to two place factors."
    ],
    data: "Survey responses from 41 students, plus data from Temple, the City of Philadelphia, SEPTA and OpenStreetMap.",
    limits: "41 students is a small group, with 3 to 5 ratings per stop, and 10 of the 41 walks were logged in 5 minutes or less. Different score weights could change the ranking. The results show patterns, not proof that changing a space would change its score."
  },

  {
    id: "outreach-planner",
    show: true,
    title: "Who lives here? A planning map for community outreach",
    stat: { value: "480,000+", label: "buildings used to estimate who lives in any area you draw" },
    summary: "A web app I built at Temple FIRM. Draw an area anywhere in Philadelphia to see its people, housing, crime and community organizations, then compare it with another.",
    context: "Temple FIRM Space Management, 2026",
    tools: ["Python", "JavaScript", "Leaflet", "Turf.js", "Census data"],
    cardImage: "card-outreach.jpg",
    images: [
      { file: "outreach-compare.jpg", alt: "Web map comparing the Sharswood and Harrison Homes planning areas in North Philadelphia, with a table of their populations", caption: "Two planning areas in North Philadelphia, compared side by side." },
      { file: "outreach-crime.jpg", alt: "Map of police service areas colored by change in reported crime from 2024 to 2025, with a chart of monthly crime", caption: "Change in reported crime from 2024 to 2025, by police service area." }
    ],
    links: [
      { label: "Open the live map", url: "https://tufirm.github.io/philadelphia-community-outreach-planner/" },
      { label: "View the code", url: "https://github.com/TUFIRM/philadelphia-community-outreach-planner" }
    ],
    question: "Outreach areas rarely follow census boundaries. How can staff see who lives in the exact area they want to serve?",
    findings: "The app estimates population, age, race, income and housing for any shape, instead of whole census tracts. It also maps more than 1,000 community organizations, and crime by month since 2014.",
    methods: [
      "Matched city property records to building footprints, to estimate where homes are and which look vacant.",
      "Spread each census tract’s people and households across its buildings, so the totals still match the census.",
      "Kept private outreach lists off the site. Staff load them from their own computer, and they stay in the browser.",
      "Automated the monthly data update, with checks that stop it from publishing if something looks wrong."
    ],
    data: "Census ACS 2020 to 2024, city property, building and vacancy records, police data, OpenStreetMap and IRS nonprofit records.",
    limits: "The numbers for a drawn area are estimates, not a count of each building, and small areas are less certain. Some community organizations still need to be checked by hand."
  },

  {
    id: "heat-and-crime",
    show: true,
    title: "The hottest third of Philadelphia sees most of its reported crime",
    stat: { value: "68%", label: "of police incidents were in the hottest third of the city, home to 57% of residents" },
    summary: "Satellite surface temperature and 147,464 police incidents on one map. The hottest third of the city had about twice as many incidents per resident as the coolest third.",
    context: "Big Geospatial Data, spring 2026, revised December 2026",
    tools: ["Python", "GeoPandas", "Landsat 8", "Leaflet"],
    cardImage: "heat-crime.svg",
    images: [
      { file: "heat-crime.svg", alt: "Hexagon map of Philadelphia combining surface temperature and reported crime", caption: "Dark purple marks the hottest third of the city where crime is also high." }
    ],
    links: [
      { label: "Open the live map", url: "https://maximilianwaechter.github.io/big_data_final/" },
      { label: "View the code", url: "https://github.com/maximilianwaechter/big_data_final" }
    ],
    question: "Where in Philadelphia do extreme surface heat and high crime overlap?",
    findings: "Half of all incidents fell in just 147 of 968 hexagons, about 15% of the city. Of those, 127 were also in the hottest third. Part of the overlap is where people live: the hottest third also has 57% of residents. It still had about 110 incidents per 1,000 residents, against 51 in the coolest third. The link between heat and crime (Spearman correlation of 0.77) drops to 0.56 once population is held constant.",
    methods: [
      "Averaged Landsat 8 surface temperature inside each of 968 hexagons.",
      "Counted 2025 police incidents in the same hexagons.",
      "Split heat into thirds and crime by share of incidents, then combined them in a bivariate map.",
      "Used 2020 census blocks to compare incidents per resident and test the link with population held constant.",
      "Repeated the heat and crime comparison on three other satellite dates, and the pattern held."
    ],
    data: "One Landsat 8 scene from July 4, 2025, 2025 police incidents from OpenDataPhilly, and 2020 census block counts.",
    limits: "Heat does not have to be the cause. Dense, paved areas are hotter and busier, and census counts miss the workers and visitors who fill places like Center City. Landsat also measures roofs and pavement, not the air people feel."
  },

  {
    id: "housing-construction",
    show: true,
    title: "Where does population growth lead to new housing?",
    stat: { value: "20 of 381", label: "census tracts hold half the homes finished from 2021 to 2025" },
    summary: "Philadelphia finished roughly 29,000 homes in those five years. Past growth goes with new housing mainly in parts of North and Northwest Philadelphia.",
    context: "GIS Programming, fall 2025. Rebuilt with new data in December 2026.",
    tools: ["Python", "MGWR", "GeoPandas", "Spatial regression"],
    cardImage: "card-housing.jpg",
    images: [
      { file: "housing-growth.jpg", alt: "Map of Philadelphia showing where population growth is linked to new housing, strongest in Oak Lane, Olney, Roxborough and Wynnefield", caption: "Where 2010 to 2020 population growth is clearly linked to new housing." },
      { file: "housing-construction.jpg", alt: "Map of new homes per 1,000 existing homes by census tract, highest around Center City, Northern Liberties and Kensington", caption: "New homes finished from 2021 to 2025, per 1,000 existing homes." },
      { file: "housing-effects.jpg", alt: "Four maps showing where population growth, vacancy, crime and income are linked to construction", caption: "Each factor works at its own scale. The income result did not hold up when extreme growth rates were trimmed." }
    ],
    links: [],
    question: "Did neighborhoods that grew in the 2010s go on to get more new housing, and does the answer depend on where you look?",
    findings: "The link with growth is clear in 63 of 381 tracts. Those are not the building hot spots: they got about 15 new homes per 1,000 existing ones, against 45 elsewhere. Letting each relationship vary by place explained 70% of the variation, against 21% for one citywide model.",
    methods: [
      "Counted only finished residential permits, once per address, which cut 40,625 permitted homes to 29,910.",
      "Moved 2010 census blocks to 2020 tracts to measure growth before the construction.",
      "Compared ordinary regression, geographically weighted regression (GWR) and multiscale GWR.",
      "Tested predictions on tracts the models had not seen, and reran the model with extreme growth rates trimmed."
    ],
    data: "Philadelphia building permits and police incidents, 2010 and 2020 census counts, and American Community Survey income.",
    limits: "These are links, not causes, and zoning and land prices are not included. For predicting new tracts, averaging the eight nearest ones beat the local model, so this is better for describing the city than forecasting it."
  },

  {
    id: "wildfire-database",
    show: true,
    title: "Whose land burns in California?",
    stat: { value: "63%", label: "of acres burned from 2010 to 2025 were on federal land, which is about 46% of the state" },
    summary: "A PostGIS database of more than 92,000 state records on wildfires, prescribed burns and land ownership.",
    context: "Spatial Database Design, fall 2025. Rebuilt with new data in December 2026.",
    tools: ["PostgreSQL", "PostGIS", "SQL", "Python"],
    cardImage: "card-wildfire.jpg",
    images: [
      { file: "wildfire-fires.jpg", alt: "Map of California wildfires from 2010 to 2025 over land ownership", caption: "Wildfires from 2010 to 2025 over land ownership." },
      { file: "wildfire-containment.jpg", alt: "Charts of median days to containment by agency and fire size", caption: "Median days to contain a fire, compared within size groups." },
      { file: "wildfire-schema.jpg", alt: "Diagram of the eight database tables and how they connect", caption: "Three map tables and five lookup tables." }
    ],
    links: [],
    question: "Whose land burns, how long do fires take to contain, and how does prescribed burning compare with wildfire?",
    findings: "National forests alone were 51% of the acres burned. County fires were contained fastest, or tied for fastest, at every fire size. Wildfires burned about 17 times as many acres as recorded prescribed burns.",
    methods: [
      "Designed a third normal form schema with three map tables and five lookup tables.",
      "Repaired 1,396 invalid shapes and checked every record against the source.",
      "Cut each fire at ownership boundaries, so no acre counts toward two owners.",
      "Compared containment times among fires of similar size."
    ],
    data: "CAL FIRE records downloaded in December 2026: 23,334 fire perimeters, 11,975 prescribed burns and 57,404 land ownership areas.",
    limits: "The state's fire and prescribed burn records are incomplete. Containment times describe the records and do not rank agencies, because terrain and access differ."
  },

  {
    id: "la-wildfire-risk",
    show: true,
    title: "Which parts of Los Angeles County are most likely to burn?",
    stat: { value: "36%", label: "of high-risk land burned from 2017 to 2025, against 4% of low-risk land" },
    summary: "Fuel and slope scored for every 30 meter cell, then checked against real fires.",
    context: "Spatial Database Design, rebuilt December 2026",
    tools: ["PostGIS raster", "SQL", "Python", "LANDFIRE"],
    cardImage: "card-la.jpg",
    compare: {
      before: { file: "la-before.jpg", label: "Predicted risk", alt: "Map of Los Angeles County wildfire risk scored with 2016 vegetation, highest in the mountains" },
      after: { file: "la-after.jpg", label: "What burned, 2017 to 2025", alt: "Map of the same area showing land that burned from 2017 to 2025, mostly in the mountains" },
      key: [["#9c2a14", "High risk"], ["#e8894a", "Moderate"], ["#f8d5a8", "Low"], ["#e3e5e2", "No wildland fuel"], ["#3b1f5c", "Burned"]],
      caption: "Drag to compare. Risk is scored with 2016 vegetation, before any of these fires. Catalina and San Clemente islands are not shown."
    },
    images: [
      { file: "la-risk.jpg", alt: "Map of wildfire risk in Los Angeles County, highest in the San Gabriel and Santa Susana mountain areas", caption: "Fuel and slope combined, using 2025 vegetation." },
      { file: "la-test.jpg", alt: "Bar chart showing 35.9% of high-risk land burned, against 4.4% of low-risk land", caption: "The same method with 2016 vegetation, checked against fires from 2017 to 2025." },
      { file: "la-areas.jpg", alt: "Stacked bars of wildfire risk in the county's eight planning areas", caption: "Risk in each of the county's eight planning areas." }
    ],
    links: [],
    question: "Which parts of the county have the most dangerous mix of fuel and terrain, and do those places really burn more?",
    findings: "23% of the county is high risk. The San Gabriel Valley (40%) and San Fernando Valley (36%) areas have the largest shares, because both reach into the mountains. Of the land scored high using 2016 vegetation, 36% burned by 2025, against 4% of low-risk land. Slope did most of the work: on its own, it predicts the fires about as well as the full score.",
    methods: [
      "Scored fuel and slope from 1 to 5 in PostGIS and combined them with map algebra.",
      "Tested the method on fires that came after the vegetation data, using my California wildfire database.",
      "Tested average and strong wind, and left both out because they did not improve the match."
    ],
    data: "LANDFIRE fuel models and slope, Global Wind Atlas, gridMET daily wind, Los Angeles County planning areas and CAL FIRE fire perimeters.",
    limits: "This shows where wildland is likely to burn, not which homes are in danger. Santa Ana winds are not captured."
  },

  {
    id: "police-deployment",
    show: true,
    title: "Do more patrols mean less crime?",
    stat: { value: "6 years", label: "of patrols and crime compared across Philadelphia’s police districts" },
    summary: "In Philadelphia from 2017 to 2022, districts with more patrols had higher crime rates. That may reflect police being sent where crime already is.",
    context: "GIS for Health Data Analysis, spring 2025",
    tools: ["R", "Python", "Regression"],
    cardImage: "card-patrol.jpg",
    images: [
      { file: "patrol-change.jpg", alt: "Map of change in patrol count by Philadelphia police district, 2017 to 2022", caption: "Change in the number of patrol units in each district, 2017 to 2022." },
      { file: "patrol-effect.jpg", alt: "Yearly regression coefficients with 95 percent confidence intervals", caption: "The link between patrols and crime each year, with 95% confidence intervals." }
    ],
    links: [],
    question: "Is police deployment preventing crime or responding to it?",
    findings: "The link was strongest in 2019, when each additional patrol unit was associated with 9.01 more crimes per 1,000 residents. It weakened to about 5 in 2020 and 2021, then rose to 6.06 in 2022.",
    methods: [
      "Compared crime rates and patrol counts by police district.",
      "Ran a separate regression for each year from 2017 to 2022."
    ],
    data: "Philadelphia crime incidents, patrol counts and population by police district.",
    limits: "This is an association across a small number of districts. It does not show that patrols cause crime."
  },

  {
    id: "mushrooms",
    show: true,
    title: "Mushroom Season: when and where five mushrooms are found",
    stat: { value: "91%", label: "of maitake sightings are in September and October" },
    summary: "An interactive map of 120,755 U.S. sightings by month, land type and protected land.",
    context: "Independent rebuild of a 2025 dashboard, December 2026",
    tools: ["JavaScript", "MapLibre", "Python", "GeoPandas", "GBIF"],
    cardImage: "card-mushrooms.jpg",
    images: [
      { file: "mushroom-season.jpg", alt: "Map of the United States with colored dots for five mushrooms over a shaded height background", caption: "All sightings over the height background, with monthly totals below." },
      { file: "mushroom-land.jpg", alt: "Map of north-central Pennsylvania with land types, striped state land and mushroom sightings", caption: "Land types and state land in north-central Pennsylvania." }
    ],
    links: [
      { label: "Open the live map", url: "https://maximilianwaechter.github.io/medicinal-mushrooms/" },
      { label: "View the code", url: "https://github.com/maximilianwaechter/medicinal-mushrooms" },
      { label: "See version 1 (R Shiny)", url: "https://tuj97893.shinyapps.io/medmushroom/" }
    ],
    question: "When and where are turkey tail, reishi, lion’s mane, maitake and chaga found, and on what kind of land?",
    findings: "Maitake has the sharpest season, with 91% of sightings in September and October, while turkey tail is found all year. About 13% of precisely located sightings are on protected state land, which covers about 3% of the lower 48.",
    methods: [
      "Cleaned 144,534 GBIF records down to 120,755, removing repeats, undated records and very loose locations.",
      "Added elevation and tree cover, and matched sightings to federal and state land from USGS.",
      "Built a web map with a month player, place search, sighting photos, and height and land type backgrounds."
    ],
    data: "GBIF sightings from 2010 to December 2026, USGS protected areas and land cover, and U.S. Forest Service tree cover.",
    limits: "Sightings show where people look and report, not how many mushrooms there are. Some may be misidentified. Land, elevation and tree cover comparisons use only sightings located within 250 meters."
  },

  // BLANK TEMPLATE. Copy this block, fill it in, and set show: true.
  {
    id: "short-name-with-dashes",
    show: false,
    title: "The question or finding, in one line",
    stat: { value: "", label: "" }, // your strongest number, then what it means
    summary: "One or two sentences on what it is and what you found.",
    context: "Class or setting, and when",
    tools: ["Tool one", "Tool two"],
    cardImage: "",
    images: [
      // { file: "my-map.jpg", alt: "What the picture shows", caption: "What to notice" }
    ],
    links: [
      // { label: "View the code", url: "https://github.com/..." }
    ],
    question: "",
    findings: "",
    methods: [],
    data: "",
    limits: ""
  }

];
