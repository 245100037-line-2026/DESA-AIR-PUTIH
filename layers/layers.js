var wms_layers = [];

var format_JALAN_0 = new ol.format.GeoJSON();
var features_JALAN_0 = format_JALAN_0.readFeatures(json_JALAN_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JALAN_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JALAN_0.addFeatures(features_JALAN_0);
var lyr_JALAN_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JALAN_0, 
                style: style_JALAN_0,
                popuplayertitle: 'JALAN',
                interactive: true,
                title: '<img src="styles/legend/JALAN_0.png" /> JALAN'
            });
var format_BANGUNAN_1 = new ol.format.GeoJSON();
var features_BANGUNAN_1 = format_BANGUNAN_1.readFeatures(json_BANGUNAN_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BANGUNAN_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BANGUNAN_1.addFeatures(features_BANGUNAN_1);
var lyr_BANGUNAN_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BANGUNAN_1, 
                style: style_BANGUNAN_1,
                popuplayertitle: 'BANGUNAN',
                interactive: true,
                title: '<img src="styles/legend/BANGUNAN_1.png" /> BANGUNAN'
            });
var format_SUNGAI_2 = new ol.format.GeoJSON();
var features_SUNGAI_2 = format_SUNGAI_2.readFeatures(json_SUNGAI_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SUNGAI_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SUNGAI_2.addFeatures(features_SUNGAI_2);
var lyr_SUNGAI_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SUNGAI_2, 
                style: style_SUNGAI_2,
                popuplayertitle: 'SUNGAI',
                interactive: true,
                title: '<img src="styles/legend/SUNGAI_2.png" /> SUNGAI'
            });
var format_DesaIndonesia_3 = new ol.format.GeoJSON();
var features_DesaIndonesia_3 = format_DesaIndonesia_3.readFeatures(json_DesaIndonesia_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaIndonesia_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaIndonesia_3.addFeatures(features_DesaIndonesia_3);
var lyr_DesaIndonesia_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaIndonesia_3, 
                style: style_DesaIndonesia_3,
                popuplayertitle: 'Desa Indonesia',
                interactive: true,
                title: '<img src="styles/legend/DesaIndonesia_3.png" /> Desa Indonesia'
            });

lyr_JALAN_0.setVisible(true);lyr_BANGUNAN_1.setVisible(true);lyr_SUNGAI_2.setVisible(true);lyr_DesaIndonesia_3.setVisible(true);
var layersList = [lyr_JALAN_0,lyr_BANGUNAN_1,lyr_SUNGAI_2,lyr_DesaIndonesia_3];
lyr_JALAN_0.set('fieldAliases', {'id': 'id', 'JL.BESAR': 'JL.BESAR', 'JL.KECIL': 'JL.KECIL', });
lyr_BANGUNAN_1.set('fieldAliases', {'id': 'id', 'BANGUNAN': 'BANGUNAN', });
lyr_SUNGAI_2.set('fieldAliases', {'id': 'id', });
lyr_DesaIndonesia_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KD_PROV': 'KD_PROV', 'KD_KABKOTA': 'KD_KABKOTA', 'KD_KEC': 'KD_KEC', 'KD_DESA': 'KD_DESA', 'NM_PROV': 'NM_PROV', 'NM_KABKOTA': 'NM_KABKOTA', 'NM_KEC': 'NM_KEC', 'NM_DESA': 'NM_DESA', 'LUAS_DESA': 'LUAS_DESA', });
lyr_JALAN_0.set('fieldImages', {'id': '', 'JL.BESAR': '', 'JL.KECIL': '', });
lyr_BANGUNAN_1.set('fieldImages', {'id': 'TextEdit', 'BANGUNAN': 'TextEdit', });
lyr_SUNGAI_2.set('fieldImages', {'id': 'TextEdit', });
lyr_DesaIndonesia_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'KD_PROV': 'TextEdit', 'KD_KABKOTA': 'TextEdit', 'KD_KEC': 'TextEdit', 'KD_DESA': 'TextEdit', 'NM_PROV': 'TextEdit', 'NM_KABKOTA': 'TextEdit', 'NM_KEC': 'TextEdit', 'NM_DESA': 'TextEdit', 'LUAS_DESA': 'TextEdit', });
lyr_JALAN_0.set('fieldLabels', {'id': 'no label', 'JL.BESAR': 'no label', 'JL.KECIL': 'no label', });
lyr_BANGUNAN_1.set('fieldLabels', {'id': 'no label', 'BANGUNAN': 'no label', });
lyr_SUNGAI_2.set('fieldLabels', {'id': 'no label', });
lyr_DesaIndonesia_3.set('fieldLabels', {'OBJECTID': 'no label', 'KD_PROV': 'no label', 'KD_KABKOTA': 'no label', 'KD_KEC': 'no label', 'KD_DESA': 'no label', 'NM_PROV': 'no label', 'NM_KABKOTA': 'no label', 'NM_KEC': 'no label', 'NM_DESA': 'no label', 'LUAS_DESA': 'no label', });
lyr_DesaIndonesia_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});