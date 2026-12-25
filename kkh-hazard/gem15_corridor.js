// GEM-15 15 m surface and terrain models over the Karakoram Highway corridor (download done in Python, src/02b_gem15.py).
var gem = ee.ImageCollection('projects/climate-and-sustainability/assets/gem-15_v1')
  .filterBounds(ee.Geometry.Rectangle([72.6, 33.7, 77.0, 37.2])).mosaic();
Map.setCenter(74.82, 36.32, 11);
Map.addLayer(gem.select('dtm'), {min: 1500, max: 6000}, 'GEM-15 dtm');
Map.addLayer(gem.select('dsm').subtract(gem.select('dtm')), {min: 0, max: 20, palette: ['white', 'green']}, 'dsm - dtm');
