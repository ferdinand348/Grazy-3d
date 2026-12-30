# New York reconstruction — source register

Research snapshot: 30 December 2026  
Scope: Manhattan street morphology, recognizable districts, building massing and visual reference photography.

## Primary geometry sources

| Source | Intended use | Rights / conditions | Status |
|---|---|---|---|
| [NYC Open Data — BUILDING (5zhs-2jue)](https://data.cityofnewyork.us/City-Government/BUILDING/5zhs-2jue/about_data) | Polygon footprints, building names, roof height and construction year | Public NYC Open Data dataset; retain source attribution and check dataset-specific terms before redistribution | **Integrated at runtime** for a wider Manhattan/Hudson-area bounding box |
| [NYC Open Data — 3-D Building Model (tnru-abg2)](https://data.cityofnewyork.us/d/tnru-abg2) | Higher-detail city building massing / iconic roof forms | Public city dataset; review download terms and format before bundling | Research target; not yet imported |
| [NYC Open Data — NYC 3D Model by Community District (u5j4-zxpn)](https://data.cityofnewyork.us/City-Government/NYC-3D-Model-by-Community-District/u5j4-zxpn) | 2014 aerial-survey building model, roofs, streets, parks and rail layers | Public city dataset; verify per-file terms | Research target; not yet imported |
| [NYC Open Data — BUILDING_P](https://data.cityofnewyork.us/d/u9wf-3gbt) | Footprint cross-check / centroid layer | Public city dataset | Reference |\n| [OpenStreetMap / Overpass API](https://www.openstreetmap.org/copyright) | Manhattan road center-lines and highway classes | Open Database Licence (ODbL); provide attribution and observe share-alike obligations for database derivatives | **Integrated at runtime** for a wider Manhattan–Hoboken road query |

The game requests a limited geographic subset of BUILDING from the Socrata JSON endpoint. It converts each polygon to a Three.js extrusion using HEIGHT_ROOF in feet (converted to the scene's three-metre unit scale) for approximate building massing. NYC's metadata states that HEIGHT_ROOF is roof height above ground in feet and may be zero or NULL when unavailable. The Manhattan and Hoboken road network is requested from OpenStreetMap through Overpass and drawn as road segments using highway classes. Hoboken building ways are also requested separately; tagged heights are treated as metres, otherwise building levels are used to estimate height. It does **not** copy Google Maps, Google Street View, Bing Maps imagery or proprietary map tiles.

Height field definition: [NYC OTI Building Footprints metadata](https://github.com/CityOfNewYork/nyc-geo-metadata/blob/main/Metadata/Metadata_BuildingFootprints.md).\n\n## Photographic references reviewed

These are source pages, not permission to ignore their individual terms. Use the linked original file page for attribution and licence details; do not hotlink a thumbnail as a game texture.

| District / subject | Reference | Author / source | Licence shown on source page | Use |
|---|---|---|---|---|
| Manhattan skyline from Brooklyn Bridge Park | [Wikimedia Commons file](https://commons.wikimedia.org/wiki/File:Manhattan_Skyline_from_Brooklyn_Bridge_Park.jpg) | Arribas91, own work | CC BY-SA (verify exact version on file page) | Skyline silhouette and riverfront composition |
| Downtown skyline panorama | [Wikimedia Commons file](https://commons.wikimedia.org/wiki/File:Skyline_(10762093613).jpg) | spurekar / Flickr | CC BY 2.0 | Downtown skyline profile |
| Times Square | [Wikimedia Commons file](https://commons.wikimedia.org/wiki/File:Times_Square,_NYC.jpg) | Macieklew, own work | CC BY-SA 4.0 | Signage density, canyon proportions, nighttime colour |
| Times Square (2023) | [Wikimedia Commons file](https://commons.wikimedia.org/wiki/File:Times_Square,_New_York_City,_20231003_1232_1916.jpg) | Jakub Hałun, own work | CC BY 4.0 | Modern street and facade reference |
| Central Park aerial | [Wikimedia Commons file](https://commons.wikimedia.org/wiki/File:2010_New_York_City_Central_Park_aerial.jpg) | Nicholas Hartmann, own work | CC BY-SA 4.0 | Park perimeter and landscape massing |
| Fifth Avenue | [Wikimedia Commons file](https://commons.wikimedia.org/wiki/File:Fifth_Ave_-_explore_8.05.2014_-_Flickr_-_Maciek_Lulko.jpg) | Maciek Lulko / Flickr | Verify on source file page | Avenue scale and street canyon |
| Fifth Avenue (CC BY-SA option) | [Wikimedia Commons file](https://commons.wikimedia.org/wiki/File:5th_Avenue_in_NYC.jpg) | Teo Romera / Flickr | CC BY-SA 2.0 | Avenue perspective |
| Wall Street | [Wikimedia Commons file](https://commons.wikimedia.org/wiki/File:Wall_Street,_New_York_City.jpg) | Francesca.hyanna19, own work | CC BY-SA 4.0 | Narrow financial-district street canyon |
| New York Stock Exchange | [Wikimedia Commons file](https://commons.wikimedia.org/wiki/File:New_York_Stock_Exchange,_Wall_Street,_New_York_City.jpg) | Francesca.hyanna19, own work | CC BY-SA 4.0 | Institutional facade reference |
| Broadway | [Wikimedia Commons file](https://commons.wikimedia.org/wiki/File:Broadway_street_scene_at_116th_Street,_Manhattan,_New_York_City.jpg) | Z3lvs, own work | Verify on source file page | Broadway street scene and diagonal street character |
| Brooklyn Bridge | [Wikimedia Commons file](https://commons.wikimedia.org/wiki/File:Brooklyn_Bridge_1_New_York.JPG) | Christoph Radtke, own work | CC BY 3.0 or GFDL 1.2 (choose a listed licence and comply) | Bridge tower and cable reference |
| Subway entrance | [Wikimedia Commons file](https://commons.wikimedia.org/wiki/File:NYC_Subway_entrance_BW_vc.jpg) | Paul Sableman | CC BY 2.0 | Subway stair / street furniture reference |
| Brownstone residential facade | [Wikimedia Commons file](https://commons.wikimedia.org/wiki/File:2005_New_York_City_upper_West_Side_brownstone.jpg) | Nicholas Hartmann, own work | CC BY-SA 4.0 | Residential facade proportions |
| Hoboken view toward Manhattan | [Wikimedia Commons file](https://commons.wikimedia.org/wiki/File:Manhattan_Skyline_from_Hoboken_171.jpg) | Kidfly182, own work | CC BY 4.0 | Cross-river skyline and waterfront |
| Hoboken waterfront panorama | [Wikimedia Commons file](https://commons.wikimedia.org/wiki/File:Manhattan_Skyline_from_Hoboken_148.jpg) | Kidfly182, own work | CC BY 4.0 | Skyline spacing from Hoboken |

## Reconstruction notes and limitations

- Search-engine result pages (Google Images / Bing Images) are discovery tools only. The original host page and licence must be checked for every asset.
- Google Street View, Google Maps and Bing Maps imagery are not used as game textures or geometry inputs.
- The current implementation is a first GIS-backed massing pass, not photogrammetry, NeRF or Gaussian Splatting. Manhattan footprints are extruded using official NYC roof heights; Hoboken footprints are built from OSM building polygons and estimated/tagged heights. NYC's own metadata describes the footprints as full perimeter outlines captured from aerial imagery and other city records; roof heights are feet above ground and may be missing. It uses official building polygons extruded to approximate roof height.
- The Manhattan and Hoboken street networks come from OpenStreetMap. Hoboken building footprints are queried separately from OSM. The Hudson crossing is a provisional game bridge, not an accurate surveyed bridge model; vehicle models and interiors remain provisional.
- The NYC 2014 district 3D model and detailed official 3D building model are the next geometry imports. High-detail landmark models (Times Square signage, NYSE facade, Brooklyn Bridge towers, subway entrances) need separate modelling and visual QA.
- Interior spaces are not included yet. Apartment, hotel and office interiors require separately sourced permissively licensed assets or original modelling.
- Before redistributing any photo-derived texture, record creator, original URL, exact licence version, attribution text, download date and any ShareAlike obligations here.

## Current implementation

index.html requests up to 12,000 NYC building records in a wider Manhattan/Hudson-area bounding box from NYC Open Data at runtime, plus OSM road geometry and Hoboken building ways. The OSM/NYC requests require a live connection and may be throttled or unavailable; counts are shown in the HUD/log. If the public endpoint is unavailable, the HUD reports that the official city model is offline and the rest of the prototype remains playable.


## Optional Google 3D reference view (Build 05)

The game now includes an optional Google Maps JavaScript API 3D Maps reference overlay. Press **G** in the game to open it, enter a browser-local API key, and load a Google 3D view centered on the Hudson riverfront between Manhattan and Hoboken. This is a separate reference view, not Google geometry imported into the Three.js game world. Google renders its own map content in the official web component.

Setup: enable the Maps JavaScript API and billing in Google Cloud, create a browser key restricted by HTTP referrer to the deployed GitHub Pages origin and restrict it to the Maps JavaScript API. The key is stored only in that browser's local storage. Do not commit the key to the repository. Google documents the 3D Maps web component and API-key setup here: https://developers.google.com/maps/documentation/javascript/3d/get-started and https://developers.google.com/maps/documentation/javascript/3d/overview.

For EEA-billed projects, Google's Photorealistic 3D Tiles Map Tiles API endpoint is unavailable; Google's Maps JavaScript API 3D Maps is the alternative integration path documented by Google. Actual display depends on account configuration, billing, API enablement, browser referrer restrictions and regional coverage. The Google overlay has not been verified with a live API key in this repository.
