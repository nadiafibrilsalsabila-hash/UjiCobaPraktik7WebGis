var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt0.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_aksesibilitas_univunion_1 = new ol.format.GeoJSON();
var features_aksesibilitas_univunion_1 = format_aksesibilitas_univunion_1.readFeatures(json_aksesibilitas_univunion_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_aksesibilitas_univunion_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_aksesibilitas_univunion_1.addFeatures(features_aksesibilitas_univunion_1);
var lyr_aksesibilitas_univunion_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_aksesibilitas_univunion_1, 
                style: style_aksesibilitas_univunion_1,
                popuplayertitle: 'aksesibilitas_univ — union',
                interactive: true,
    title: 'aksesibilitas_univ — union<br />\
    <img src="styles/legend/aksesibilitas_univunion_1_0.png" /> 1,2km (15 menit)<br />\
    <img src="styles/legend/aksesibilitas_univunion_1_1.png" /> 2,4km (30 menit)<br />' });
var format_PTNDISURABAYA_2 = new ol.format.GeoJSON();
var features_PTNDISURABAYA_2 = format_PTNDISURABAYA_2.readFeatures(json_PTNDISURABAYA_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PTNDISURABAYA_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PTNDISURABAYA_2.addFeatures(features_PTNDISURABAYA_2);
var lyr_PTNDISURABAYA_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PTNDISURABAYA_2, 
                style: style_PTNDISURABAYA_2,
                popuplayertitle: 'PTN DI SURABAYA',
                interactive: true,
    title: 'PTN DI SURABAYA<br />\
    <img src="styles/legend/PTNDISURABAYA_2_0.png" /> ITS Manyar<br />\
    <img src="styles/legend/PTNDISURABAYA_2_1.png" /> ITS Sukolilo<br />\
    <img src="styles/legend/PTNDISURABAYA_2_2.png" /> UIN Sunan Ampel<br />\
    <img src="styles/legend/PTNDISURABAYA_2_3.png" /> UNAIR A<br />\
    <img src="styles/legend/PTNDISURABAYA_2_4.png" /> UNAIR B<br />\
    <img src="styles/legend/PTNDISURABAYA_2_5.png" /> UNAIR C<br />\
    <img src="styles/legend/PTNDISURABAYA_2_6.png" /> UNESA Ketintang<br />\
    <img src="styles/legend/PTNDISURABAYA_2_7.png" /> UNESA Lidah Wetan<br />\
    <img src="styles/legend/PTNDISURABAYA_2_8.png" /> UPNV Jatim<br />' });

lyr_GoogleHybrid_0.setVisible(true);lyr_aksesibilitas_univunion_1.setVisible(true);lyr_PTNDISURABAYA_2.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_aksesibilitas_univunion_1,lyr_PTNDISURABAYA_2];
lyr_aksesibilitas_univunion_1.set('fieldAliases', {'fid': 'fid', 'Access': 'Access', });
lyr_PTNDISURABAYA_2.set('fieldAliases', {'fid': 'fid', 'Nama': 'Nama', 'Kampus': 'Kampus', 'Ranking QS': 'Ranking QS', 'Tahun Berdiri': 'Tahun Berdiri', 'Fakultas': 'Fakultas', 'Foto': 'Foto', });
lyr_aksesibilitas_univunion_1.set('fieldImages', {'fid': 'TextEdit', 'Access': 'TextEdit', });
lyr_PTNDISURABAYA_2.set('fieldImages', {'fid': 'TextEdit', 'Nama': 'TextEdit', 'Kampus': 'TextEdit', 'Ranking QS': 'TextEdit', 'Tahun Berdiri': 'Range', 'Fakultas': 'TextEdit', 'Foto': 'ExternalResource', });
lyr_aksesibilitas_univunion_1.set('fieldLabels', {'fid': 'no label', 'Access': 'no label', });
lyr_PTNDISURABAYA_2.set('fieldLabels', {'fid': 'hidden field', 'Nama': 'hidden field', 'Kampus': 'inline label - always visible', 'Ranking QS': 'inline label - always visible', 'Tahun Berdiri': 'inline label - always visible', 'Fakultas': 'header label - always visible', 'Foto': 'no label', });
lyr_PTNDISURABAYA_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});