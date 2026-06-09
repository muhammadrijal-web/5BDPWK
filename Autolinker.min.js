var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_MGL_1 = new ol.format.GeoJSON();
var features_MGL_1 = format_MGL_1.readFeatures(json_MGL_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MGL_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MGL_1.addFeatures(features_MGL_1);
var lyr_MGL_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MGL_1, 
                style: style_MGL_1,
                popuplayertitle: 'MGL',
                interactive: true,
                title: '<img src="styles/legend/MGL_1.png" /> MGL'
            });
var format_DetailBangunan_2 = new ol.format.GeoJSON();
var features_DetailBangunan_2 = format_DetailBangunan_2.readFeatures(json_DetailBangunan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DetailBangunan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DetailBangunan_2.addFeatures(features_DetailBangunan_2);
var lyr_DetailBangunan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DetailBangunan_2, 
                style: style_DetailBangunan_2,
                popuplayertitle: 'Detail Bangunan',
                interactive: true,
    title: 'Detail Bangunan<br />\
    <img src="styles/legend/DetailBangunan_2_0.png" /> chapel<br />\
    <img src="styles/legend/DetailBangunan_2_1.png" /> church<br />\
    <img src="styles/legend/DetailBangunan_2_2.png" /> commercial<br />\
    <img src="styles/legend/DetailBangunan_2_3.png" /> house<br />\
    <img src="styles/legend/DetailBangunan_2_4.png" /> musalla<br />\
    <img src="styles/legend/DetailBangunan_2_5.png" /> residential<br />\
    <img src="styles/legend/DetailBangunan_2_6.png" /> retail<br />\
    <img src="styles/legend/DetailBangunan_2_7.png" /> school<br />\
    <img src="styles/legend/DetailBangunan_2_8.png" /> SPPG<br />\
    <img src="styles/legend/DetailBangunan_2_9.png" /> yes<br />' });
var format_SPPGMAGELANG_3 = new ol.format.GeoJSON();
var features_SPPGMAGELANG_3 = format_SPPGMAGELANG_3.readFeatures(json_SPPGMAGELANG_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SPPGMAGELANG_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SPPGMAGELANG_3.addFeatures(features_SPPGMAGELANG_3);
var lyr_SPPGMAGELANG_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SPPGMAGELANG_3, 
                style: style_SPPGMAGELANG_3,
                popuplayertitle: 'SPPG MAGELANG',
                interactive: true,
                title: '<img src="styles/legend/SPPGMAGELANG_3.png" /> SPPG MAGELANG'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_MGL_1.setVisible(true);lyr_DetailBangunan_2.setVisible(true);lyr_SPPGMAGELANG_3.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_MGL_1,lyr_DetailBangunan_2,lyr_SPPGMAGELANG_3];
lyr_MGL_1.set('fieldAliases', {'GID_3': 'GID_3', 'GID_0': 'GID_0', 'COUNTRY': 'COUNTRY', 'GID_1': 'GID_1', 'NAME_1': 'NAME_1', 'NL_NAME_1': 'NL_NAME_1', 'GID_2': 'GID_2', 'NAME_2': 'NAME_2', 'NL_NAME_2': 'NL_NAME_2', 'NAME_3': 'NAME_3', 'VARNAME_3': 'VARNAME_3', 'NL_NAME_3': 'NL_NAME_3', 'TYPE_3': 'TYPE_3', 'ENGTYPE_3': 'ENGTYPE_3', 'CC_3': 'CC_3', 'HASC_3': 'HASC_3', });
lyr_DetailBangunan_2.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', 'Nama': 'Nama', 'Alamat': 'Alamat', 'path': 'path', });
lyr_SPPGMAGELANG_3.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'Alamat': 'Alamat', });
lyr_MGL_1.set('fieldImages', {'GID_3': 'TextEdit', 'GID_0': 'TextEdit', 'COUNTRY': 'TextEdit', 'GID_1': 'TextEdit', 'NAME_1': 'TextEdit', 'NL_NAME_1': 'TextEdit', 'GID_2': 'TextEdit', 'NAME_2': 'TextEdit', 'NL_NAME_2': 'TextEdit', 'NAME_3': 'TextEdit', 'VARNAME_3': 'TextEdit', 'NL_NAME_3': 'TextEdit', 'TYPE_3': 'TextEdit', 'ENGTYPE_3': 'TextEdit', 'CC_3': 'TextEdit', 'HASC_3': 'TextEdit', });
lyr_DetailBangunan_2.set('fieldImages', {'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'building': 'TextEdit', 'Nama': 'TextEdit', 'Alamat': 'TextEdit', 'path': 'TextEdit', });
lyr_SPPGMAGELANG_3.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', 'Alamat': 'TextEdit', });
lyr_MGL_1.set('fieldLabels', {'GID_3': 'no label', 'GID_0': 'inline label - always visible', 'COUNTRY': 'no label', 'GID_1': 'header label - visible with data', 'NAME_1': 'no label', 'NL_NAME_1': 'no label', 'GID_2': 'no label', 'NAME_2': 'no label', 'NL_NAME_2': 'no label', 'NAME_3': 'no label', 'VARNAME_3': 'no label', 'NL_NAME_3': 'no label', 'TYPE_3': 'no label', 'ENGTYPE_3': 'no label', 'CC_3': 'no label', 'HASC_3': 'no label', });
lyr_DetailBangunan_2.set('fieldLabels', {'full_id': 'header label - visible with data', 'osm_id': 'header label - visible with data', 'osm_type': 'header label - visible with data', 'building': 'header label - visible with data', 'Nama': 'inline label - visible with data', 'Alamat': 'header label - visible with data', 'path': 'no label', });
lyr_SPPGMAGELANG_3.set('fieldLabels', {'id': 'header label - visible with data', 'Nama': 'header label - always visible', 'Alamat': 'header label - visible with data', });
lyr_SPPGMAGELANG_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});