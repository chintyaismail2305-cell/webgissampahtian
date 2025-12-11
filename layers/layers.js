var wms_layers = [];


        var lyr_GoogleRoad_0 = new ol.layer.Tile({
            'title': 'Google Road',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_Administrasi_Padang_1 = new ol.format.GeoJSON();
var features_Administrasi_Padang_1 = format_Administrasi_Padang_1.readFeatures(json_Administrasi_Padang_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Administrasi_Padang_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Administrasi_Padang_1.addFeatures(features_Administrasi_Padang_1);
var lyr_Administrasi_Padang_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Administrasi_Padang_1, 
                style: style_Administrasi_Padang_1,
                popuplayertitle: 'Administrasi_Padang',
                interactive: false,
                title: '<img src="styles/legend/Administrasi_Padang_1.png" /> Administrasi_Padang'
            });
var format_Kerterjangkauan_2 = new ol.format.GeoJSON();
var features_Kerterjangkauan_2 = format_Kerterjangkauan_2.readFeatures(json_Kerterjangkauan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kerterjangkauan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kerterjangkauan_2.addFeatures(features_Kerterjangkauan_2);
var lyr_Kerterjangkauan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kerterjangkauan_2, 
                style: style_Kerterjangkauan_2,
                popuplayertitle: 'Kerterjangkauan',
                interactive: true,
    title: 'Kerterjangkauan<br />\
    <img src="styles/legend/Kerterjangkauan_2_0.png" /> Cukup dekat<br />\
    <img src="styles/legend/Kerterjangkauan_2_1.png" /> Masih terjangkau<br />\
    <img src="styles/legend/Kerterjangkauan_2_2.png" /> Sangat dekat<br />\
    <img src="styles/legend/Kerterjangkauan_2_3.png" /> Tidak Terlayani<br />' });
var format_BufferSpatialJoin_3 = new ol.format.GeoJSON();
var features_BufferSpatialJoin_3 = format_BufferSpatialJoin_3.readFeatures(json_BufferSpatialJoin_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BufferSpatialJoin_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BufferSpatialJoin_3.addFeatures(features_BufferSpatialJoin_3);
var lyr_BufferSpatialJoin_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BufferSpatialJoin_3, 
                style: style_BufferSpatialJoin_3,
                popuplayertitle: 'BufferSpatialJoin',
                interactive: true,
    title: 'BufferSpatialJoin<br />\
    <img src="styles/legend/BufferSpatialJoin_3_0.png" /> 100.00000000000<br />\
    <img src="styles/legend/BufferSpatialJoin_3_1.png" /> 250.00000000000<br />\
    <img src="styles/legend/BufferSpatialJoin_3_2.png" /> 500.00000000000<br />' });
var format_Jaringan_Jalan_4 = new ol.format.GeoJSON();
var features_Jaringan_Jalan_4 = format_Jaringan_Jalan_4.readFeatures(json_Jaringan_Jalan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jaringan_Jalan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jaringan_Jalan_4.addFeatures(features_Jaringan_Jalan_4);
var lyr_Jaringan_Jalan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jaringan_Jalan_4, 
                style: style_Jaringan_Jalan_4,
                popuplayertitle: 'Jaringan_Jalan',
                interactive: false,
    title: 'Jaringan_Jalan<br />\
    <img src="styles/legend/Jaringan_Jalan_4_0.png" /> Jalan Arteri<br />\
    <img src="styles/legend/Jaringan_Jalan_4_1.png" /> Jalan Lain<br />\
    <img src="styles/legend/Jaringan_Jalan_4_2.png" /> Jalan Lokal<br />\
    <img src="styles/legend/Jaringan_Jalan_4_3.png" /> Jalan Setapak<br />' });
var format_Total_TPS_Estimasi_5 = new ol.format.GeoJSON();
var features_Total_TPS_Estimasi_5 = format_Total_TPS_Estimasi_5.readFeatures(json_Total_TPS_Estimasi_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Total_TPS_Estimasi_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Total_TPS_Estimasi_5.addFeatures(features_Total_TPS_Estimasi_5);
var lyr_Total_TPS_Estimasi_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Total_TPS_Estimasi_5, 
                style: style_Total_TPS_Estimasi_5,
                popuplayertitle: 'Total_TPS_Estimasi',
                interactive: false,
                title: '<img src="styles/legend/Total_TPS_Estimasi_5.png" /> Total_TPS_Estimasi'
            });
var format_TPS_Jenis_4_6 = new ol.format.GeoJSON();
var features_TPS_Jenis_4_6 = format_TPS_Jenis_4_6.readFeatures(json_TPS_Jenis_4_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TPS_Jenis_4_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TPS_Jenis_4_6.addFeatures(features_TPS_Jenis_4_6);
var lyr_TPS_Jenis_4_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TPS_Jenis_4_6, 
                style: style_TPS_Jenis_4_6,
                popuplayertitle: 'TPS_Jenis_4',
                interactive: true,
    title: 'TPS_Jenis_4<br />\
    <img src="styles/legend/TPS_Jenis_4_6_0.png" /> PEMUKIMAN MASYARAKAT<br />\
    <img src="styles/legend/TPS_Jenis_4_6_1.png" /> TERSEDIA JAM 16:00 - 05:00 WIB<br />\
    <img src="styles/legend/TPS_Jenis_4_6_2.png" /> WAJIB RETRIBUSI<br />' });

lyr_GoogleRoad_0.setVisible(true);lyr_Administrasi_Padang_1.setVisible(true);lyr_Kerterjangkauan_2.setVisible(true);lyr_BufferSpatialJoin_3.setVisible(true);lyr_Jaringan_Jalan_4.setVisible(true);lyr_Total_TPS_Estimasi_5.setVisible(true);lyr_TPS_Jenis_4_6.setVisible(true);
var layersList = [lyr_GoogleRoad_0,lyr_Administrasi_Padang_1,lyr_Kerterjangkauan_2,lyr_BufferSpatialJoin_3,lyr_Jaringan_Jalan_4,lyr_Total_TPS_Estimasi_5,lyr_TPS_Jenis_4_6];
lyr_Administrasi_Padang_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Area': 'Shape_Area', });
lyr_Kerterjangkauan_2.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'Join_Count': 'Join_Count', 'TARGET_FID': 'TARGET_FID', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', 'OBJECTID_2': 'OBJECTID_2', 'Join_Cou_1': 'Join_Cou_1', 'TARGET_F_1': 'TARGET_F_1', 'OBJECTID_3': 'OBJECTID_3', 'Name': 'Name', 'LATTITUDE': 'LATTITUDE', 'LONGITUDE': 'LONGITUDE', 'KECAMATAN': 'KECAMATAN', 'NO': 'NO', 'TITIK_PENE': 'TITIK_PENE', 'JUMLAH_KON': 'JUMLAH_KON', 'KETERANGAN': 'KETERANGAN', 'STATUS': 'STATUS', 'JUMLAH_K_1': 'JUMLAH_K_1', 'TITIK_PE_1': 'TITIK_PE_1', 'BUFF_DIST': 'BUFF_DIST', 'ORIG_FID': 'ORIG_FID', 'Shape_Le_2': 'Shape_Le_2', 'OBJECTID_4': 'OBJECTID_4', 'NAMOBJ_1': 'NAMOBJ_1', 'FCODE_1': 'FCODE_1', 'REMARK_1': 'REMARK_1', 'SRS_ID_1': 'SRS_ID_1', 'LCODE_1': 'LCODE_1', 'METADATA_1': 'METADATA_1', 'SHAPE_Le_3': 'SHAPE_Le_3', 'Shape_Le_4': 'Shape_Le_4', 'Shape_Area': 'Shape_Area', 'Luas': 'Luas', 'Total_Est': 'Total_Est', 'Shape_Le_5': 'Shape_Le_5', 'Shape_Ar_1': 'Shape_Ar_1', 'Shape_Le_6': 'Shape_Le_6', 'Shape_Ar_2': 'Shape_Ar_2', 'Keterjangk': 'Keterjangkauan', });
lyr_BufferSpatialJoin_3.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'Join_Count': 'Join_Count', 'TARGET_FID': 'TARGET_FID', 'OBJECTID': 'OBJECTID', 'Name': 'Nama TPS', 'LATTITUDE': 'Lattitude', 'LONGITUDE': 'Longitude', 'KECAMATAN': 'Kecamatan', 'NO': 'NO', 'TITIK_PENE': 'Titik Penempatan Kontainer', 'JUMLAH_KON': 'Jumlah Kontainer', 'KETERANGAN': 'KETERANGAN', 'STATUS': 'Status', 'JUMLAH_K_1': 'JUMLAH_K_1', 'TITIK_PE_1': 'TITIK_PE_1', 'BUFF_DIST': 'Jarak Keterjangkauan', 'ORIG_FID': 'ORIG_FID', 'Shape_Leng': 'Shape_Leng', 'OBJECTID_2': 'OBJECTID_2', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Le_1': 'SHAPE_Le_1', 'Shape_Le_2': 'Shape_Le_2', 'Shape_Area': 'Shape_Area', 'Luas': 'Luas', 'Total_Est': 'Total Estimasi Populasi yang Terlayani', 'Shape_Le_3': 'Shape_Le_3', 'Shape_Ar_1': 'Shape_Ar_1', });
lyr_Jaringan_Jalan_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMRJL': 'NAMRJL', 'KONRJL': 'KONRJL', 'MATRJL': 'MATRJL', 'FGSRJL': 'FGSRJL', 'UTKRJL': 'UTKRJL', 'TOLRJL': 'TOLRJL', 'WLYRJL': 'WLYRJL', 'AUTRJL': 'AUTRJL', 'KLSRJL': 'KLSRJL', 'SPCRJL': 'SPCRJL', 'JPARJL': 'JPARJL', 'ARHRJL': 'ARHRJL', 'STARJL': 'STARJL', 'KLLRJL': 'KLLRJL', 'MEDRJL': 'MEDRJL', 'LOCRJL': 'LOCRJL', 'JARRJL': 'JARRJL', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', });
lyr_Total_TPS_Estimasi_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Join_Count': 'Join_Count', 'TARGET_FID': 'TARGET_FID', 'JOIN_FID': 'JOIN_FID', 'Name': 'Name', 'descriptio': 'descriptio', 'F12': 'F12', 'LATTITUDE': 'LATTITUDE', 'LONGITUDE': 'LONGITUDE', 'KECAMATAN': 'KECAMATAN', 'NO': 'NO', 'TITIK_PENE': 'TITIK_PENE', 'JUMLAH_KON': 'JUMLAH_KON', 'KETERANGAN': 'KETERANGAN', 'STATUS': 'STATUS', 'gx_media_l': 'gx_media_l', 'JUMLAH_K_1': 'JUMLAH_K_1', 'TITIK_PE_1': 'TITIK_PE_1', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', });
lyr_TPS_Jenis_4_6.set('fieldAliases', {'Name': 'Nama TPS', 'descriptio': 'descriptio', 'LATTITUDE': 'LATTITUDE', 'LONGITUDE': 'LONGITUDE', 'KECAMATAN': 'KECAMATAN', 'TITIK_PENE': 'TITIK_PENE', 'JUMLAH_KON': 'JUMLAH_KON', 'KETERANGAN': 'Jenis Kontainer', 'STATUS': 'STATUS', 'JUMLAH_K_1': 'JUMLAH_K_1', 'TITIK_PE_1': 'TITIK_PE_1', });
lyr_Administrasi_Padang_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'KDPPUM': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'KDPBPS': 'TextEdit', 'FCODE': 'TextEdit', 'LUASWH': 'TextEdit', 'UUPP': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDBPUM': 'TextEdit', 'WADMKD': 'TextEdit', 'WIADKD': 'TextEdit', 'WADMKC': 'TextEdit', 'WIADKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WIADKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADPR': 'TextEdit', 'TIPADM': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Kerterjangkauan_2.set('fieldImages', {'OBJECTID_1': 'Hidden', 'Join_Count': 'Hidden', 'TARGET_FID': 'Hidden', 'OBJECTID': 'Hidden', 'NAMOBJ': 'Hidden', 'FCODE': 'Hidden', 'REMARK': 'Hidden', 'SRS_ID': 'Hidden', 'LCODE': 'Hidden', 'METADATA': 'Hidden', 'SHAPE_Leng': 'Hidden', 'Shape_Le_1': 'Hidden', 'OBJECTID_2': 'Hidden', 'Join_Cou_1': 'Hidden', 'TARGET_F_1': 'Hidden', 'OBJECTID_3': 'Hidden', 'Name': 'Hidden', 'LATTITUDE': 'Hidden', 'LONGITUDE': 'Hidden', 'KECAMATAN': 'Hidden', 'NO': 'Hidden', 'TITIK_PENE': 'Hidden', 'JUMLAH_KON': 'Hidden', 'KETERANGAN': 'Hidden', 'STATUS': 'Hidden', 'JUMLAH_K_1': 'Hidden', 'TITIK_PE_1': 'Hidden', 'BUFF_DIST': 'Hidden', 'ORIG_FID': 'Hidden', 'Shape_Le_2': 'Hidden', 'OBJECTID_4': 'Hidden', 'NAMOBJ_1': 'Hidden', 'FCODE_1': 'Hidden', 'REMARK_1': 'Hidden', 'SRS_ID_1': 'Hidden', 'LCODE_1': 'Hidden', 'METADATA_1': 'Hidden', 'SHAPE_Le_3': 'Hidden', 'Shape_Le_4': 'Hidden', 'Shape_Area': 'Hidden', 'Luas': 'Hidden', 'Total_Est': 'Hidden', 'Shape_Le_5': 'Hidden', 'Shape_Ar_1': 'Hidden', 'Shape_Le_6': 'Hidden', 'Shape_Ar_2': 'Hidden', 'Keterjangk': 'TextEdit', });
lyr_BufferSpatialJoin_3.set('fieldImages', {'OBJECTID_1': 'Hidden', 'Join_Count': 'Hidden', 'TARGET_FID': 'Hidden', 'OBJECTID': 'Hidden', 'Name': 'TextEdit', 'LATTITUDE': 'TextEdit', 'LONGITUDE': 'TextEdit', 'KECAMATAN': 'TextEdit', 'NO': 'Hidden', 'TITIK_PENE': 'TextEdit', 'JUMLAH_KON': 'TextEdit', 'KETERANGAN': 'Hidden', 'STATUS': 'TextEdit', 'JUMLAH_K_1': 'Hidden', 'TITIK_PE_1': 'Hidden', 'BUFF_DIST': 'TextEdit', 'ORIG_FID': 'Hidden', 'Shape_Leng': 'Hidden', 'OBJECTID_2': 'Hidden', 'NAMOBJ': 'Hidden', 'FCODE': 'Hidden', 'REMARK': 'Hidden', 'SRS_ID': 'Hidden', 'LCODE': 'Hidden', 'METADATA': 'Hidden', 'SHAPE_Le_1': 'Hidden', 'Shape_Le_2': 'Hidden', 'Shape_Area': 'Hidden', 'Luas': 'Hidden', 'Total_Est': 'TextEdit', 'Shape_Le_3': 'Hidden', 'Shape_Ar_1': 'Hidden', });
lyr_Jaringan_Jalan_4.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMRJL': 'TextEdit', 'KONRJL': 'TextEdit', 'MATRJL': 'TextEdit', 'FGSRJL': 'TextEdit', 'UTKRJL': 'TextEdit', 'TOLRJL': 'TextEdit', 'WLYRJL': 'TextEdit', 'AUTRJL': 'TextEdit', 'KLSRJL': 'TextEdit', 'SPCRJL': 'TextEdit', 'JPARJL': 'TextEdit', 'ARHRJL': 'TextEdit', 'STARJL': 'TextEdit', 'KLLRJL': 'TextEdit', 'MEDRJL': 'TextEdit', 'LOCRJL': 'TextEdit', 'JARRJL': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'Shape_Le_1': 'TextEdit', });
lyr_Total_TPS_Estimasi_5.set('fieldImages', {'OBJECTID': '', 'Join_Count': '', 'TARGET_FID': '', 'JOIN_FID': '', 'Name': '', 'descriptio': '', 'F12': '', 'LATTITUDE': '', 'LONGITUDE': '', 'KECAMATAN': '', 'NO': '', 'TITIK_PENE': '', 'JUMLAH_KON': '', 'KETERANGAN': '', 'STATUS': '', 'gx_media_l': '', 'JUMLAH_K_1': '', 'TITIK_PE_1': '', 'NAMOBJ': '', 'FCODE': '', 'REMARK': '', 'SRS_ID': '', 'LCODE': '', 'METADATA': '', 'SHAPE_Leng': '', });
lyr_TPS_Jenis_4_6.set('fieldImages', {'Name': 'TextEdit', 'descriptio': 'Hidden', 'LATTITUDE': 'Hidden', 'LONGITUDE': 'Hidden', 'KECAMATAN': 'Hidden', 'TITIK_PENE': 'Hidden', 'JUMLAH_KON': 'Hidden', 'KETERANGAN': 'TextEdit', 'STATUS': 'Hidden', 'JUMLAH_K_1': 'Hidden', 'TITIK_PE_1': 'Hidden', });
lyr_Administrasi_Padang_1.set('fieldLabels', {'OBJECTID': 'header label - always visible', 'KDPPUM': 'no label', 'NAMOBJ': 'no label', 'REMARK': 'no label', 'KDPBPS': 'no label', 'FCODE': 'no label', 'LUASWH': 'no label', 'UUPP': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDBBPS': 'no label', 'KDBPUM': 'no label', 'WADMKD': 'no label', 'WIADKD': 'no label', 'WADMKC': 'no label', 'WIADKC': 'no label', 'WADMKK': 'no label', 'WIADKK': 'no label', 'WADMPR': 'no label', 'WIADPR': 'no label', 'TIPADM': 'no label', 'SHAPE_Leng': 'no label', 'Shape_Le_1': 'no label', 'Shape_Area': 'no label', });
lyr_Kerterjangkauan_2.set('fieldLabels', {'Keterjangk': 'inline label - always visible', });
lyr_BufferSpatialJoin_3.set('fieldLabels', {'Name': 'inline label - always visible', 'LATTITUDE': 'inline label - always visible', 'LONGITUDE': 'inline label - always visible', 'KECAMATAN': 'inline label - always visible', 'TITIK_PENE': 'inline label - always visible', 'JUMLAH_KON': 'inline label - always visible', 'STATUS': 'inline label - always visible', 'BUFF_DIST': 'inline label - always visible', 'Total_Est': 'inline label - always visible', });
lyr_Jaringan_Jalan_4.set('fieldLabels', {'OBJECTID': 'no label', 'NAMRJL': 'no label', 'KONRJL': 'no label', 'MATRJL': 'no label', 'FGSRJL': 'no label', 'UTKRJL': 'no label', 'TOLRJL': 'no label', 'WLYRJL': 'no label', 'AUTRJL': 'no label', 'KLSRJL': 'no label', 'SPCRJL': 'no label', 'JPARJL': 'no label', 'ARHRJL': 'no label', 'STARJL': 'no label', 'KLLRJL': 'no label', 'MEDRJL': 'no label', 'LOCRJL': 'no label', 'JARRJL': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'SHAPE_Leng': 'no label', 'Shape_Le_1': 'no label', });
lyr_Total_TPS_Estimasi_5.set('fieldLabels', {'OBJECTID': 'no label', 'Join_Count': 'no label', 'TARGET_FID': 'no label', 'JOIN_FID': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'F12': 'no label', 'LATTITUDE': 'no label', 'LONGITUDE': 'no label', 'KECAMATAN': 'no label', 'NO': 'no label', 'TITIK_PENE': 'no label', 'JUMLAH_KON': 'no label', 'KETERANGAN': 'no label', 'STATUS': 'no label', 'gx_media_l': 'no label', 'JUMLAH_K_1': 'no label', 'TITIK_PE_1': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'SHAPE_Leng': 'no label', });
lyr_TPS_Jenis_4_6.set('fieldLabels', {'Name': 'inline label - always visible', 'KETERANGAN': 'inline label - always visible', });
lyr_TPS_Jenis_4_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});