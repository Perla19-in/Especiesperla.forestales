var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_MaPADEALTURASMmapa_de_alturas_m_1 = new ol.format.GeoJSON();
var features_MaPADEALTURASMmapa_de_alturas_m_1 = format_MaPADEALTURASMmapa_de_alturas_m_1.readFeatures(json_MaPADEALTURASMmapa_de_alturas_m_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MaPADEALTURASMmapa_de_alturas_m_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MaPADEALTURASMmapa_de_alturas_m_1.addFeatures(features_MaPADEALTURASMmapa_de_alturas_m_1);
var lyr_MaPADEALTURASMmapa_de_alturas_m_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MaPADEALTURASMmapa_de_alturas_m_1, 
                style: style_MaPADEALTURASMmapa_de_alturas_m_1,
                popuplayertitle: 'MaPA DE ALTURAS M — mapa_de_alturas_m',
                interactive: true,
    title: 'MaPA DE ALTURAS M — mapa_de_alturas_m<br />\
    <img src="styles/legend/MaPADEALTURASMmapa_de_alturas_m_1_0.png" /> casuarinas<br />\
    <img src="styles/legend/MaPADEALTURASMmapa_de_alturas_m_1_1.png" /> Ciprés<br />\
    <img src="styles/legend/MaPADEALTURASMmapa_de_alturas_m_1_2.png" /> Fresno<br />\
    <img src="styles/legend/MaPADEALTURASMmapa_de_alturas_m_1_3.png" /> Jacaranda<br />\
    <img src="styles/legend/MaPADEALTURASMmapa_de_alturas_m_1_4.png" /> Pinos<br />\
    <img src="styles/legend/MaPADEALTURASMmapa_de_alturas_m_1_5.png" /> <br />' });
var format_Perlamapa_de_alturas_m__mapa_de_alturas_m_2 = new ol.format.GeoJSON();
var features_Perlamapa_de_alturas_m__mapa_de_alturas_m_2 = format_Perlamapa_de_alturas_m__mapa_de_alturas_m_2.readFeatures(json_Perlamapa_de_alturas_m__mapa_de_alturas_m_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Perlamapa_de_alturas_m__mapa_de_alturas_m_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Perlamapa_de_alturas_m__mapa_de_alturas_m_2.addFeatures(features_Perlamapa_de_alturas_m__mapa_de_alturas_m_2);
var lyr_Perlamapa_de_alturas_m__mapa_de_alturas_m_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Perlamapa_de_alturas_m__mapa_de_alturas_m_2, 
                style: style_Perlamapa_de_alturas_m__mapa_de_alturas_m_2,
                popuplayertitle: 'Perla — mapa_de_alturas_m__mapa_de_alturas_m',
                interactive: true,
                title: '<img src="styles/legend/Perlamapa_de_alturas_m__mapa_de_alturas_m_2.png" /> Perla — mapa_de_alturas_m__mapa_de_alturas_m'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_MaPADEALTURASMmapa_de_alturas_m_1.setVisible(true);lyr_Perlamapa_de_alturas_m__mapa_de_alturas_m_2.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_MaPADEALTURASMmapa_de_alturas_m_1,lyr_Perlamapa_de_alturas_m__mapa_de_alturas_m_2];
lyr_MaPADEALTURASMmapa_de_alturas_m_1.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ESPECIE': 'ESPECIE', 'DN_cm': 'DN_cm', 'DB_cm': 'DB_cm', 'H': 'H', 'SF': 'SF', 'DN_m': 'DN_m', 'AB': 'AB', 'V': 'V', 'ESPECIE ': 'ESPECIE ', 'layer': 'layer', 'path': 'path', });
lyr_Perlamapa_de_alturas_m__mapa_de_alturas_m_2.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ESPECIE': 'ESPECIE', 'DN_cm': 'DN_cm', 'DB_cm': 'DB_cm', 'H': 'H', 'SF': 'SF', 'DN_m': 'DN_m', 'AB': 'AB', 'V': 'V', 'ESPECIE ': 'ESPECIE ', 'layer': 'layer', 'path': 'path', });
lyr_MaPADEALTURASMmapa_de_alturas_m_1.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'ESPECIE': 'TextEdit', 'DN_cm': 'TextEdit', 'DB_cm': 'TextEdit', 'H': 'TextEdit', 'SF': 'Range', 'DN_m': 'TextEdit', 'AB': 'TextEdit', 'V': 'TextEdit', 'ESPECIE ': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_Perlamapa_de_alturas_m__mapa_de_alturas_m_2.set('fieldImages', {'fid': '', 'ID': '', 'ESPECIE': '', 'DN_cm': '', 'DB_cm': '', 'H': '', 'SF': '', 'DN_m': '', 'AB': '', 'V': '', 'ESPECIE ': '', 'layer': '', 'path': '', });
lyr_MaPADEALTURASMmapa_de_alturas_m_1.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'ESPECIE': 'no label', 'DN_cm': 'no label', 'DB_cm': 'no label', 'H': 'no label', 'SF': 'no label', 'DN_m': 'no label', 'AB': 'no label', 'V': 'no label', 'ESPECIE ': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_Perlamapa_de_alturas_m__mapa_de_alturas_m_2.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'ESPECIE': 'no label', 'DN_cm': 'no label', 'DB_cm': 'no label', 'H': 'no label', 'SF': 'no label', 'DN_m': 'no label', 'AB': 'no label', 'V': 'no label', 'ESPECIE ': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_Perlamapa_de_alturas_m__mapa_de_alturas_m_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});