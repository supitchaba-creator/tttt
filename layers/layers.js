var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format__1 = new ol.format.GeoJSON();
var features__1 = format__1.readFeatures(json__1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__1.addFeatures(features__1);
var lyr__1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__1, 
                style: style__1,
                popuplayertitle: 'ไปเชียงใหม่ไม่มีเน็ตใช้เน็ตยังไง',
                interactive: true,
                title: '<img src="styles/legend/_1.png" /> ไปเชียงใหม่ไม่มีเน็ตใช้เน็ตยังไง'
            });
var format_citizeninfo_health_20200314_2 = new ol.format.GeoJSON();
var features_citizeninfo_health_20200314_2 = format_citizeninfo_health_20200314_2.readFeatures(json_citizeninfo_health_20200314_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_citizeninfo_health_20200314_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_citizeninfo_health_20200314_2.addFeatures(features_citizeninfo_health_20200314_2);
var lyr_citizeninfo_health_20200314_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_citizeninfo_health_20200314_2, 
                style: style_citizeninfo_health_20200314_2,
                popuplayertitle: 'citizeninfo_health_20200314',
                interactive: true,
                title: '<img src="styles/legend/citizeninfo_health_20200314_2.png" /> citizeninfo_health_20200314'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr__1.setVisible(true);lyr_citizeninfo_health_20200314_2.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr__1,lyr_citizeninfo_health_20200314_2];
lyr__1.set('fieldAliases', {'_id': '_id', 'ลูกค้า': 'ลูกค้า', 'หมู่บ้าน': 'หมู่บ้าน', 'ตึก/อาคาร': 'ตึก/อาคาร', 'หมู่': 'หมู่', 'ตำบล': 'ตำบล', 'อำเภอ/เขต': 'อำเภอ/เขต', 'จังหวัด(ติดตั้ง)': 'จังหวัด(ติดตั้ง)', 'ที่อยู่': 'ที่อยู่', 'หมายเลขวงจร': 'หมายเลขวงจร', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_citizeninfo_health_20200314_2.set('fieldAliases', {'รหัสหน่วยงาน': 'รหัสหน่วยงาน', 'กระทรวง': 'กระทรวง', 'กรม': 'กรม', 'หน่วยงาน': 'หน่วยงาน', 'หมุดที่ไม่พบความผิดปกติ': 'หมุดที่ไม่พบความผิดปกติ', 'ที่อยู่จุดบริการ': 'ที่อยู่จุดบริการ', 'ละติจูด': 'ละติจูด', 'ลองติจูด': 'ลองติจูด', });
lyr__1.set('fieldImages', {'_id': '', 'ลูกค้า': '', 'หมู่บ้าน': '', 'ตึก/อาคาร': '', 'หมู่': '', 'ตำบล': '', 'อำเภอ/เขต': '', 'จังหวัด(ติดตั้ง)': '', 'ที่อยู่': '', 'หมายเลขวงจร': '', 'Latitude': '', 'Longitude': '', });
lyr_citizeninfo_health_20200314_2.set('fieldImages', {'รหัสหน่วยงาน': '', 'กระทรวง': '', 'กรม': '', 'หน่วยงาน': '', 'หมุดที่ไม่พบความผิดปกติ': '', 'ที่อยู่จุดบริการ': '', 'ละติจูด': '', 'ลองติจูด': '', });
lyr__1.set('fieldLabels', {'_id': 'no label', 'ลูกค้า': 'no label', 'หมู่บ้าน': 'no label', 'ตึก/อาคาร': 'no label', 'หมู่': 'no label', 'ตำบล': 'no label', 'อำเภอ/เขต': 'no label', 'จังหวัด(ติดตั้ง)': 'no label', 'ที่อยู่': 'no label', 'หมายเลขวงจร': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', });
lyr_citizeninfo_health_20200314_2.set('fieldLabels', {'รหัสหน่วยงาน': 'no label', 'กระทรวง': 'no label', 'กรม': 'no label', 'หน่วยงาน': 'no label', 'หมุดที่ไม่พบความผิดปกติ': 'no label', 'ที่อยู่จุดบริการ': 'no label', 'ละติจูด': 'no label', 'ลองติจูด': 'no label', });
lyr_citizeninfo_health_20200314_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});