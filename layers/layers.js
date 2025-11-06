var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_department_store3_1 = new ol.format.GeoJSON();
var features_department_store3_1 = format_department_store3_1.readFeatures(json_department_store3_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_department_store3_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_department_store3_1.addFeatures(features_department_store3_1);
var lyr_department_store3_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_department_store3_1, 
                style: style_department_store3_1,
                popuplayertitle: 'department_store (3)',
                interactive: true,
                title: '<img src="styles/legend/department_store3_1.png" /> department_store (3)'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_department_store3_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_department_store3_1];
lyr_department_store3_1.set('fieldAliases', {'id': 'id', 'name': 'name', 'address': 'address', 'dcode': 'dcode', 'tel': 'tel', 'time': 'time', });
lyr_department_store3_1.set('fieldImages', {'id': '', 'name': '', 'address': '', 'dcode': '', 'tel': '', 'time': '', });
lyr_department_store3_1.set('fieldLabels', {'id': 'no label', 'name': 'no label', 'address': 'no label', 'dcode': 'no label', 'tel': 'inline label - visible with data', 'time': 'no label', });
lyr_department_store3_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});