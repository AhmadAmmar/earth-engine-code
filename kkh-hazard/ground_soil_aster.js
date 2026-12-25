// Soil (SoilGrids 250 m) and ASTER mineral indices over the Karakoram Highway network box; download in Python, src/06_geology_soil.py.
var box = ee.Geometry.Rectangle([71.2, 33.4, 77.2, 37.2]);
var clay = ee.Image('projects/soilgrids-isric/clay_mean').select('clay_0-5cm_mean');
var aster = ee.ImageCollection('ASTER/AST_L1T_003').filterBounds(box).filterDate('2000-03-01', '2008-04-01')
  .filter(ee.Filter.lt('CLOUDCOVER', 10)).filter(ee.Filter.calendarRange(6, 10, 'month'))
  .filter(ee.Filter.listContains('ORIGINAL_BANDS_PRESENT', 'B09'));
var alOH = aster.map(function (i) {
  return i.select('B05').add(i.select('B07')).divide(i.select('B06')).rename('AlOH');
}).median();
Map.centerObject(box, 7);
Map.addLayer(clay.clip(box), {min: 50, max: 400}, 'clay 0-5 cm (g/kg)');
Map.addLayer(alOH.clip(box), {min: 1.9, max: 2.3}, 'ASTER AlOH index');
