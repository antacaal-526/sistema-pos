const db = require('./database');

const productosActualizados = [
  { barcode: "1", nombre: "AJONJOLI NATURAL 500 G", stock: 9, precio: 13000, min_stock: 5 },
  { barcode: "2", nombre: "AJONJOLI TOSTADO 500 G", stock: 2, precio: 13500, min_stock: 5 },
  { barcode: "3", nombre: "10 X 25 250 G", stock: 9, precio: 6800, min_stock: 5 },
  { barcode: "4", nombre: "ALMENDRA NATURAL 500 G", stock: 11, precio: 26200, min_stock: 5 },
  { barcode: "5", nombre: "DATIL 100 G", stock: 11, precio: 5000, min_stock: 5 },
  { barcode: "6", nombre: "AVENA 500 G", stock: 6, precio: 3000, min_stock: 5 },
  { barcode: "7", nombre: "GELATINA SIN SABOR 125G", stock: 8, precio: 8350, min_stock: 5 },
  { barcode: "8", nombre: "GELATINA SIN SABOR 250 G", stock: 3, precio: 16100, min_stock: 5 },
  { barcode: "9", nombre: "PIMIENTA NEGRA ENTERA 50 G", stock: 20, precio: 4050, min_stock: 5 },
  { barcode: "10", nombre: "FROOTLOOPS 100 G", stock: 3, precio: 2600, min_stock: 5 },
  { barcode: "11", nombre: "ARANDANOS 500 G", stock: 5, precio: 19800, min_stock: 5 },
  { barcode: "12", nombre: "SEMILLA DE CALABAZA 250", stock: 10, precio: 14600, min_stock: 5 },
  { barcode: "13", nombre: "AJONJOLI NATURAL 250 G", stock: 7, precio: 6800, min_stock: 5 },
  { barcode: "14", nombre: "AJONJOLI TOSTADO 250 G", stock: 10, precio: 7050, min_stock: 5 },
  { barcode: "15", nombre: "ALMENDRA DULCE 250 G", stock: 5, precio: 8100, min_stock: 5 },
  { barcode: "16", nombre: "ALMENDRA NATURAL 250G", stock: 5, precio: 13400, min_stock: 5 },
  { barcode: "17", nombre: "ARANDANOS 125 G", stock: 10, precio: 5400, min_stock: 5 },
  { barcode: "18", nombre: "ARANDANOS 250 G", stock: 7, precio: 10200, min_stock: 5 },
  { barcode: "19", nombre: "3/2 X 20 (50 UN )", stock: 20, precio: 2600, min_stock: 5 },
  { barcode: "20", nombre: "BOLSA 30 KL", stock: 0, precio: 700, min_stock: 5 },
  { barcode: "21", nombre: "BOLSA 10 KL", stock: 0, precio: 400, min_stock: 5 },
  { barcode: "22", nombre: "BOLSA 2 KL", stock: 0, precio: 200, min_stock: 5 },
  { barcode: "23", nombre: "5 X 25 KILO", stock: 0, precio: 26000, min_stock: 5 },
  { barcode: "24", nombre: "MACADAMIA 200G", stock: 5, precio: 19200, min_stock: 5 },
  { barcode: "26", nombre: "PIMIENTA NEGRA ENTERA 125 G", stock: 6, precio: 9950, min_stock: 5 },
  { barcode: "27", nombre: "ALMENDRA DULCE 125 G", stock: 5, precio: 4350, min_stock: 5 },
  { barcode: "28", nombre: "ALMENDRA NATURAL 125 G", stock: 9, precio: 7000, min_stock: 5 },
  { barcode: "29", nombre: "COCO RALLADO CON AZÚCAR 250 G", stock: 0, precio: 9300, min_stock: 5 },
  { barcode: "30", nombre: "PIMIENTA BLANCA MOLIDA 50 G", stock: 11, precio: 3650, min_stock: 5 },
  { barcode: "31", nombre: "ALMENDRA DULCE 50 G", stock: 22, precio: 1900, min_stock: 5 },
  { barcode: "32", nombre: "ALMENDRA NATURAL 50 G", stock: 15, precio: 3200, min_stock: 5 },
  { barcode: "33", nombre: "ARANDANOS 50 G", stock: 25, precio: 3000, min_stock: 5 },
  { barcode: "34", nombre: "AVELLANA 50G", stock: 1, precio: 5600, min_stock: 5 },
  { barcode: "35", nombre: "AVELLANA 100G", stock: 7, precio: 11200, min_stock: 5 },
  { barcode: "36", nombre: "3/2 X 20 100 UND", stock: 17, precio: 4000, min_stock: 5 },
  { barcode: "37", nombre: "AVELLANA 150G", stock: 14, precio: 16350, min_stock: 5 },
  { barcode: "38", nombre: "10 X 20 KILO", stock: 4, precio: 26000, min_stock: 5 },
  { barcode: "39", nombre: "7 X 25 250 G", stock: 7, precio: 6800, min_stock: 5 },
  { barcode: "40", nombre: "CURCUMA 250 G", stock: 4, precio: 6450, min_stock: 5 },
  { barcode: "41", nombre: "4 X 20 250 G", stock: 5, precio: 6800, min_stock: 5 },
  { barcode: "42", nombre: "4 X 20 ( 50 UN)", stock: 10, precio: 2700, min_stock: 5 },
  { barcode: "44", nombre: "3/2 X 20 250 G", stock: 12, precio: 6800, min_stock: 5 },
  { barcode: "45", nombre: "4 X 25 KILO", stock: 0, precio: 26000, min_stock: 5 },
  { barcode: "46", nombre: "6 X 25 250 G", stock: 4, precio: 6800, min_stock: 5 },
  { barcode: "48", nombre: "3/2 X 25 250 G", stock: 2, precio: 6800, min_stock: 5 },
  { barcode: "49", nombre: "SEMILLAS GIRASOL CHOCOLATE 100", stock: 0, precio: 6000, min_stock: 5 },
  { barcode: "50", nombre: "10 X 20 250 G", stock: 4, precio: 6800, min_stock: 5 },
  { barcode: "52", nombre: "3/2 X 25 KILO", stock: 3, precio: 26000, min_stock: 5 },
  { barcode: "53", nombre: "5/2 X 25 100 UND", stock: 4, precio: 4500, min_stock: 5 },
  { barcode: "54", nombre: "CHOCO KRISPIS 100 G", stock: 2, precio: 2300, min_stock: 5 },
  { barcode: "55", nombre: "3/2 X 25 100 UND", stock: 5, precio: 4000, min_stock: 5 },
  { barcode: "56", nombre: "3/2 X 25 ( 50 UN)", stock: 2, precio: 2600, min_stock: 5 },
  { barcode: "57", nombre: "3/2 X 20 KL", stock: 4, precio: 26000, min_stock: 5 },
  { barcode: "58", nombre: "4 X 20 100 UND", stock: 9, precio: 4600, min_stock: 5 },
  { barcode: "59", nombre: "CARDAMOMO 50 G", stock: 22, precio: 3700, min_stock: 5 },
  { barcode: "60", nombre: "8 X 25 (250 G )", stock: 5, precio: 6800, min_stock: 5 },
  { barcode: "61", nombre: "4 X 25 250 G", stock: 17, precio: 6800, min_stock: 5 },
  { barcode: "62", nombre: "4 X 25 100 UND", stock: 13, precio: 4650, min_stock: 5 },
  { barcode: "63", nombre: "4 X 25 ( 50 UN )", stock: 23, precio: 2750, min_stock: 5 },
  { barcode: "64", nombre: "5/2 X 25 ( 250 G)", stock: 3, precio: 6800, min_stock: 5 },
  { barcode: "66", nombre: "5/2 X 25 ( 50 UN)", stock: 6, precio: 2850, min_stock: 5 },
  { barcode: "68", nombre: "5 X 25 250 G", stock: 10, precio: 6800, min_stock: 5 },
  { barcode: "69", nombre: "5 X 25 100 UND", stock: 11, precio: 4450, min_stock: 5 },
  { barcode: "70", nombre: "5 X 25 50UN", stock: 9, precio: 2800, min_stock: 5 },
  { barcode: "71", nombre: "CLAVOS 50G", stock: 17, precio: 5400, min_stock: 5 },
  { barcode: "73", nombre: "BOLSA DECORADA 6 X 15", stock: 8, precio: 4400, min_stock: 5 },
  { barcode: "74", nombre: "PIEDRA CHOCOLATE 50G", stock: 12, precio: 2300, min_stock: 5 },
  { barcode: "77", nombre: "PIEDRA CHOCOLATE 125G", stock: 4, precio: 5450, min_stock: 5 },
  { barcode: "78", nombre: "PIEDRA CHOCOLATE X 250 G", stock: 1, precio: 10300, min_stock: 5 },
  { barcode: "79", nombre: "4/2 X 25 250 G", stock: 6, precio: 6800, min_stock: 5 },
  { barcode: "81", nombre: "BORRACHITOS DISPLAY", stock: 3, precio: 18800, min_stock: 5 },
  { barcode: "82", nombre: "BORRACHITOS UN", stock: 13, precio: 1100, min_stock: 5 },
  { barcode: "85", nombre: "UVA PASA 125G", stock: 12, precio: 2600, min_stock: 5 },
  { barcode: "87", nombre: "CURCUMA 125 G", stock: 8, precio: 3500, min_stock: 5 },
  { barcode: "89", nombre: "FLOR DE JAMAICA 70 G", stock: 29, precio: 7800, min_stock: 5 },
  { barcode: "91", nombre: "MACADAMIA 100G", stock: 6, precio: 10000, min_stock: 5 },
  { barcode: "92", nombre: "4/2 X 25 100 UND", stock: 6, precio: 4200, min_stock: 5 },
  { barcode: "93", nombre: "4/2 X 25 ( 50 UN)", stock: 15, precio: 2750, min_stock: 5 },
  { barcode: "95", nombre: "CIRUELA PASA 500 G", stock: 12, precio: 19900, min_stock: 5 },
  { barcode: "96", nombre: "CIRUELA PASA 250 G", stock: 10, precio: 10250, min_stock: 5 },
  { barcode: "97", nombre: "CIRUELA PASA 125 G", stock: 10, precio: 5400, min_stock: 5 },
  { barcode: "98", nombre: "COCO RALLADO CON AZÚCAR 125 G", stock: 0, precio: 4900, min_stock: 5 },
  { barcode: "100", nombre: "SEMILLA DE CALABAZA 125 G", stock: 13, precio: 7600, min_stock: 5 },
  { barcode: "101", nombre: "MORITAS 120 G", stock: 9, precio: 4000, min_stock: 5 },
  { barcode: "102", nombre: "CANELA 25 G", stock: 47, precio: 4000, min_stock: 5 },
  { barcode: "105", nombre: "AMARANTO 100 G", stock: 2, precio: 3800, min_stock: 5 },
  { barcode: "106", nombre: "7 X 25 KILO", stock: 4, precio: 26000, min_stock: 5 },
  { barcode: "107", nombre: "COCTEL FRUTOS SECOS 250 G", stock: 7, precio: 8600, min_stock: 5 },
  { barcode: "111", nombre: "COCTEL FRUTOS SECOS 125 G", stock: 10, precio: 4600, min_stock: 5 },
  { barcode: "112", nombre: "COCTEL FRUTOS SECOS 50 G", stock: 9, precio: 2000, min_stock: 5 },
  { barcode: "114", nombre: "CORTEZA DE CERDO 500 G", stock: 50, precio: 0, min_stock: 5 },
  { barcode: "122", nombre: "ALMENDRA CHOCOLATE 50 G", stock: 14, precio: 3950, min_stock: 5 },
  { barcode: "126", nombre: "MARAÑON 200 G", stock: 0, precio: 17400, min_stock: 5 },
  { barcode: "130", nombre: "TURRON SURTIDO 6", stock: 8, precio: 5700, min_stock: 5 },
  { barcode: "133", nombre: "CHOCO KRISPIS 400 G", stock: 10, precio: 7850, min_stock: 5 },
  { barcode: "134", nombre: "CHOCO KRISPIS 200 G", stock: 6, precio: 4200, min_stock: 5 },
  { barcode: "135", nombre: "5 X 20 250 G", stock: 9, precio: 6800, min_stock: 5 },
  { barcode: "136", nombre: "COCO SIN AZÚCAR 125 G", stock: 0, precio: 6750, min_stock: 5 },
  { barcode: "137", nombre: "COCO SIN AZÚCAR 250 G", stock: 0, precio: 12850, min_stock: 5 },
  { barcode: "140", nombre: "6 X 20 250 g", stock: 4, precio: 6800, min_stock: 5 },
  { barcode: "143", nombre: "DULCE AJONJOLI X 100 UN", stock: 12, precio: 16650, min_stock: 5 },
  { barcode: "144", nombre: "DULCE DE AJONJOLI 50 UN", stock: 17, precio: 8600, min_stock: 5 },
  { barcode: "145", nombre: "DULCE AJONJOLI UN", stock: 24, precio: 250, min_stock: 5 },
  { barcode: "153", nombre: "NUEZ DEL NOGAL 200G", stock: 3, precio: 15500, min_stock: 5 },
  { barcode: "162", nombre: "FROOTLOOPS 400 G", stock: 4, precio: 8600, min_stock: 5 },
  { barcode: "163", nombre: "FROOTLOOPS 200 G", stock: 9, precio: 4600, min_stock: 5 },
  { barcode: "164", nombre: "GOMA 1/2 LUNA 60 G", stock: 4, precio: 2200, min_stock: 5 },
  { barcode: "167", nombre: "GOMA 1/2 LUNA 125 G", stock: 2, precio: 4750, min_stock: 5 },
  { barcode: "168", nombre: "GOMA 1/2 LUNA 250 G", stock: 3, precio: 8950, min_stock: 5 },
  { barcode: "170", nombre: "ARANDANO CUBIERTO CON YOGUR", stock: 2, precio: 6700, min_stock: 5 },
  { barcode: "171", nombre: "ARANDANO CUBIERTO CON YOGUR", stock: 8, precio: 3000, min_stock: 5 },
  { barcode: "172", nombre: "GRANOLA VERDE O INTEGRAL", stock: 28, precio: 10400, min_stock: 5 },
  { barcode: "178", nombre: "GOMA MEDIA LUNA 500 G", stock: 6, precio: 17300, min_stock: 5 },
  { barcode: "182", nombre: "HABAS PICANTES 500 G", stock: 5, precio: 13600, min_stock: 5 },
  { barcode: "184", nombre: "HABAS PICANTE 250 G", stock: 4, precio: 7100, min_stock: 5 },
  { barcode: "185", nombre: "HABAS 500 G", stock: 20, precio: 13600, min_stock: 5 },
  { barcode: "186", nombre: "HABAS 250 G", stock: 4, precio: 7100, min_stock: 5 },
  { barcode: "187", nombre: "HABAS 35 G", stock: 15, precio: 1500, min_stock: 5 },
  { barcode: "188", nombre: "HABAS X 5 L", stock: 2, precio: 66500, min_stock: 5 },
  { barcode: "192", nombre: "ALMENDRA DULCE 500 G", stock: 0, precio: 15600, min_stock: 5 },
  { barcode: "212", nombre: "MIXTURA 125 G", stock: 22, precio: 4000, min_stock: 5 },
  { barcode: "214", nombre: "LINAZA PEPA 500 G", stock: 12, precio: 6500, min_stock: 5 },
  { barcode: "215", nombre: "LINAZA PEPA 250 G", stock: 5, precio: 3500, min_stock: 5 },
  { barcode: "216", nombre: "LINAZA MOLIDA 500 G", stock: 4, precio: 7000, min_stock: 5 },
  { barcode: "217", nombre: "LINAZA MOLIDA 250 G", stock: 5, precio: 3800, min_stock: 5 },
  { barcode: "226", nombre: "MANI CHOCOLATE 220 G", stock: 2, precio: 7650, min_stock: 5 },
  { barcode: "227", nombre: "MANI CHOCOLATE 120G", stock: 6, precio: 4800, min_stock: 5 },
  { barcode: "228", nombre: "MANI CHOCOLATE 50 G", stock: 16, precio: 2200, min_stock: 5 },
  { barcode: "230", nombre: "MANI ALMENDRADO 250 G", stock: 5, precio: 5300, min_stock: 5 },
  { barcode: "231", nombre: "MANI ALMENDRADO 125 G", stock: 3, precio: 2950, min_stock: 5 },
  { barcode: "232", nombre: "MANI ALMENDRADO 50 G", stock: 15, precio: 1350, min_stock: 5 },
  { barcode: "234", nombre: "MANI DULCE CON AJONJOLI 500 G", stock: 46, precio: 7000, min_stock: 5 },
  { barcode: "235", nombre: "MANI DULCE CON AJONJOLI 250 G", stock: 27, precio: 3800, min_stock: 5 },
  { barcode: "236", nombre: "MANI DULCE 50 G", stock: 21, precio: 1400, min_stock: 5 },
  { barcode: "237", nombre: "MANI CON SAL 500 G", stock: 93, precio: 8000, min_stock: 5 },
  { barcode: "238", nombre: "MANI CON SAL 250 G", stock: 56, precio: 4400, min_stock: 5 },
  { barcode: "239", nombre: "MANI CON SAL 50 G", stock: 33, precio: 1400, min_stock: 5 },
  { barcode: "240", nombre: "MANI CON UVAS 500 G", stock: 33, precio: 8000, min_stock: 5 },
  { barcode: "241", nombre: "MANI CON UVAS 250 G", stock: 53, precio: 4400, min_stock: 5 },
  { barcode: "242", nombre: "MANI CON UVAS 50 G", stock: 22, precio: 1400, min_stock: 5 },
  { barcode: "243", nombre: "MANI DULCE 500 G", stock: 37, precio: 7000, min_stock: 5 },
  { barcode: "244", nombre: "MANI DULCE 250 G", stock: 36, precio: 3800, min_stock: 5 },
  { barcode: "245", nombre: "MANI CHOCOLATE COLOR 50G", stock: 21, precio: 2200, min_stock: 5 },
  { barcode: "246", nombre: "MANI NATURAL 500 G", stock: 35, precio: 8000, min_stock: 5 },
  { barcode: "247", nombre: "MANI NATURAL 250 G", stock: 2, precio: 4400, min_stock: 5 },
  { barcode: "249", nombre: "MANI CHOCOLATE COLOR 220 G", stock: 2, precio: 7650, min_stock: 5 },
  { barcode: "252", nombre: "MANI CON UVAS X 5LB", stock: 8, precio: 38500, min_stock: 5 },
  { barcode: "253", nombre: "MORITAS 50 G", stock: 7, precio: 1750, min_stock: 5 },
  { barcode: "254", nombre: "CAJA DE UVA", stock: 0, precio: 128000, min_stock: 5 },
  { barcode: "257", nombre: "MARAÑON 50G", stock: 2, precio: 4700, min_stock: 5 },
  { barcode: "258", nombre: "MANI CON SAL X 5 LB", stock: 9, precio: 38500, min_stock: 5 },
  { barcode: "259", nombre: "MANI CON SAL X @", stock: 0, precio: 190000, min_stock: 5 },
  { barcode: "262", nombre: "MIEL", stock: 0, precio: 2800, min_stock: 5 },
  { barcode: "270", nombre: "MANI DULCE CON AJONJOLI X 5 LB", stock: 8, precio: 30000, min_stock: 5 },
  { barcode: "271", nombre: "MANI DULCE X 5 LB", stock: 10, precio: 30000, min_stock: 5 },
  { barcode: "272", nombre: "MANI CHOCOLATE COLOR 120G", stock: 4, precio: 4800, min_stock: 5 },
  { barcode: "274", nombre: "DATIL 150G", stock: 11, precio: 7050, min_stock: 5 },
  { barcode: "279", nombre: "NUEZ DEL BRASIL 500 G", stock: 0, precio: 0, min_stock: 5 },
  { barcode: "280", nombre: "NUEZ DEL BRASIL 200 G", stock: 10, precio: 20000, min_stock: 5 },
  { barcode: "281", nombre: "NUEZ DEL BRASIL 100 G", stock: 2, precio: 10400, min_stock: 5 },
  { barcode: "282", nombre: "NUEZ DEL BRASIL 50 G", stock: 6, precio: 5400, min_stock: 5 },
  { barcode: "283", nombre: "MORITAS 500 G", stock: 5, precio: 14850, min_stock: 5 },
  { barcode: "284", nombre: "MORITAS 220 G", stock: 5, precio: 7450, min_stock: 5 },
  { barcode: "286", nombre: "MARAÑON 100 G", stock: 4, precio: 9100, min_stock: 5 },
  { barcode: "297", nombre: "PATACON DULCE 400 G", stock: 13, precio: 13000, min_stock: 5 },
  { barcode: "298", nombre: "PATACON DULCE 200 G", stock: 6, precio: 6800, min_stock: 5 },
  { barcode: "299", nombre: "PATACON SALADO 90 G", stock: 9, precio: 3700, min_stock: 5 },
  { barcode: "300", nombre: "PATACON SALADO 400 G", stock: 29, precio: 13000, min_stock: 5 },
  { barcode: "301", nombre: "PATACON SAL 200 G", stock: 7, precio: 6800, min_stock: 5 },
  { barcode: "305", nombre: "ALMENDRA CUBIERTO CON CHOCO", stock: 4, precio: 7300, min_stock: 5 },
  { barcode: "306", nombre: "PISTACHOS 200 G", stock: 0, precio: 19800, min_stock: 5 },
  { barcode: "307", nombre: "ANIS ESTRELLA X 50 G", stock: 33, precio: 5000, min_stock: 5 },
  { barcode: "308", nombre: "ANIS EN GRANO X 50 G", stock: 24, precio: 5200, min_stock: 5 },
  { barcode: "310", nombre: "QUINUA NATURAL 500 G", stock: 5, precio: 9000, min_stock: 5 },
  { barcode: "311", nombre: "QUINUA NATURAL 250 G", stock: 10, precio: 4800, min_stock: 5 },
  { barcode: "312", nombre: "QUINUA TOSTADA x 100g", stock: 9, precio: 5500, min_stock: 5 },
  { barcode: "314", nombre: "PATACON DULCE 90 G", stock: 6, precio: 3700, min_stock: 5 },
  { barcode: "317", nombre: "NUEZ DEL NOGAL 100 G", stock: 3, precio: 8100, min_stock: 5 },
  { barcode: "318", nombre: "ROSQUILLAS 200G", stock: 36, precio: 7250, min_stock: 5 },
  { barcode: "319", nombre: "ROSQUILLAS 40 G", stock: 57, precio: 1800, min_stock: 5 },
  { barcode: "320", nombre: "MAIZ PICANTTE 250 G", stock: 2, precio: 9900, min_stock: 5 },
  { barcode: "321", nombre: "MAIZ PICANTE 500 G", stock: 5, precio: 19300, min_stock: 5 },
  { barcode: "322", nombre: "MAIZ PICANTE 125 G", stock: 5, precio: 5200, min_stock: 5 },
  { barcode: "323", nombre: "MAIZ NATURAL 500 G", stock: 4, precio: 19300, min_stock: 5 },
  { barcode: "324", nombre: "MAIZ NATURAL 250 G", stock: 4, precio: 9900, min_stock: 5 },
  { barcode: "325", nombre: "SEMILLA DE CHIA 500 G", stock: 10, precio: 16350, min_stock: 5 },
  { barcode: "326", nombre: "SEMILLA DE CHIA 250 G", stock: 21, precio: 8500, min_stock: 5 },
  { barcode: "327", nombre: "MAIZ NATURAL 125 G", stock: 5, precio: 5200, min_stock: 5 },
  { barcode: "328", nombre: "SEMILLA DE CHIA125 G", stock: 13, precio: 3850, min_stock: 5 },
  { barcode: "331", nombre: "SEMILLA DE GIRASOL 125 G", stock: 12, precio: 3000, min_stock: 5 },
  { barcode: "332", nombre: "SEMILLA DE GIRASOL 250 G", stock: 7, precio: 5500, min_stock: 5 },
  { barcode: "335", nombre: "SEMILLA DE GIRASOL CHOCO 50", stock: 6, precio: 3700, min_stock: 5 },
  { barcode: "340", nombre: "TURRON SURTIDO X 12 UN", stock: 0, precio: 10800, min_stock: 5 },
  { barcode: "344", nombre: "TOCINETA 200 G", stock: 4, precio: 4500, min_stock: 5 },
  { barcode: "345", nombre: "TOCINETA 60 G", stock: 69, precio: 1800, min_stock: 5 },
  { barcode: "347", nombre: "TOCINETA SURTIDA 500G", stock: 15, precio: 6800, min_stock: 5 },
  { barcode: "350", nombre: "PISTACHOS 100G", stock: 2, precio: 10300, min_stock: 5 },
  { barcode: "351", nombre: "TURRON 7 GRANOS UN", stock: 11, precio: 1200, min_stock: 5 },
  { barcode: "352", nombre: "TURRON COCO UN", stock: 3, precio: 1200, min_stock: 5 },
  { barcode: "353", nombre: "TURRON MANI UN", stock: 1, precio: 1200, min_stock: 5 },
  { barcode: "355", nombre: "TURRON AJONJOLI UN", stock: 1, precio: 1200, min_stock: 5 },
  { barcode: "356", nombre: "TURRON GRANOLA UN", stock: 5, precio: 1200, min_stock: 5 },
  { barcode: "357", nombre: "TURRON QUINUA UN", stock: 1, precio: 1200, min_stock: 5 },
  { barcode: "361", nombre: "TURRON DE QUINUA X 12 UN", stock: 0, precio: 10800, min_stock: 5 },
  { barcode: "363", nombre: "TURRON DE COCO X 12 UN", stock: 0, precio: 10800, min_stock: 5 },
  { barcode: "364", nombre: "TURRON GRANOLA X 12 UN", stock: 0, precio: 10800, min_stock: 5 },
  { barcode: "365", nombre: "TURRON AJONJOLI X 12 UN", stock: 0, precio: 10800, min_stock: 5 },
  { barcode: "366", nombre: "TURRON MANI X 12 UN", stock: 0, precio: 10800, min_stock: 5 },
  { barcode: "367", nombre: "TURRON 7 GRANOS X 12 UN", stock: 0, precio: 10800, min_stock: 5 },
  { barcode: "368", nombre: "TURRON MONTREAL UN", stock: 10, precio: 1800, min_stock: 5 },
  { barcode: "369", nombre: "TURRON MONTREAL X 15 UN", stock: 2, precio: 17700, min_stock: 5 },
  { barcode: "379", nombre: "UVA CHOCOLATE 220 G", stock: 3, precio: 7650, min_stock: 5 },
  { barcode: "380", nombre: "UVA CHOCOLATE 120 G", stock: 10, precio: 4800, min_stock: 5 },
  { barcode: "381", nombre: "UVA CHOCOLATE 50 G", stock: 4, precio: 2200, min_stock: 5 },
  { barcode: "382", nombre: "UVA PASA 500 G", stock: 43, precio: 8300, min_stock: 5 },
  { barcode: "383", nombre: "UVA PASA 250 G", stock: 6, precio: 4450, min_stock: 5 },
  { barcode: "384", nombre: "UVA PASA 50 G", stock: 10, precio: 1500, min_stock: 5 },
  { barcode: "385", nombre: "UVA CHOCO COLOR 220 G", stock: 7, precio: 7650, min_stock: 5 },
  { barcode: "386", nombre: "UVA CHOCO COLOR 120 G", stock: 4, precio: 4800, min_stock: 5 },
  { barcode: "387", nombre: "UVA CHOCOLATE COLOR 50 G", stock: 21, precio: 2200, min_stock: 5 },
  { barcode: "402", nombre: "ZUCARITAS 400 G", stock: 10, precio: 7150, min_stock: 5 },
  { barcode: "403", nombre: "ZUCARITAS 200 G", stock: 7, precio: 3800, min_stock: 5 },
  { barcode: "404", nombre: "PATACON DULCE 50g", stock: 3, precio: 2300, min_stock: 5 },
  { barcode: "405", nombre: "MAIZ PICANTE 50 G", stock: 6, precio: 2300, min_stock: 5 },
  { barcode: "406", nombre: "MAIZ NATURAL 50 G", stock: 18, precio: 2300, min_stock: 5 },
  { barcode: "407", nombre: "PATACON SALADO 50g", stock: 4, precio: 2300, min_stock: 5 },
  { barcode: "408", nombre: "NUEZ DEL NOGAL 50 G", stock: 1, precio: 4200, min_stock: 5 },
  { barcode: "409", nombre: "HABAS PICANTES 35G", stock: 5, precio: 1500, min_stock: 5 },
  { barcode: "410", nombre: "MACADAMIA 50G", stock: 5, precio: 5200, min_stock: 5 },
  { barcode: "411", nombre: "PATACON X 12 UNIDADES", stock: 0, precio: 23400, min_stock: 5 },
  { barcode: "412", nombre: "MANI X 12 UNIDADES", stock: 0, precio: 16000, min_stock: 5 },
  { barcode: "413", nombre: "CAFÉ CUMBRE 500G", stock: 0, precio: 40000, min_stock: 5 },
  { barcode: "414", nombre: "CAFÉ CUMBRE 250G", stock: 0, precio: 0, min_stock: 5 },
  { barcode: "415", nombre: "CAFÉ CUMBRE 125G", stock: 0, precio: 0, min_stock: 5 },
  { barcode: "416", nombre: "ZUCARITAS 100G", stock: 10, precio: 2200, min_stock: 5 },
  { barcode: "417", nombre: "haba x 12", stock: 0, precio: 22800, min_stock: 5 },
  { barcode: "418", nombre: "huevos 50 g", stock: 5, precio: 2300, min_stock: 5 },
  { barcode: "419", nombre: "huevos 100g", stock: 5, precio: 4550, min_stock: 5 },
  { barcode: "422", nombre: "COCO RALLADO SIN AZÚCAR 125 G", stock: 0, precio: 6750, min_stock: 5 },
  { barcode: "421", nombre: "COCO RALLADO SIN AZÚCAR 250 G", stock: 0, precio: 12850, min_stock: 5 },
  { barcode: "433", nombre: "GRANOLA ROJA O DIETETICA", stock: 55, precio: 11000, min_stock: 5 }
];

db.serialize(() => {
  // 1. Crea la tabla si no existe
  db.run(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      barcode TEXT UNIQUE,
      internal_code TEXT,
      name TEXT,
      category TEXT DEFAULT 'General',
      cost_price REAL DEFAULT 0,
      sale_price REAL DEFAULT 0,
      stock INTEGER DEFAULT 0,
      min_stock INTEGER DEFAULT 5
    )
  `, (err) => {
    if (err) {
      console.error('❌ Error creando la tabla products:', err.message);
      return;
    }

    console.log('✔ Tabla products lista.');

    let procesados = 0;
    let actualizados = 0;
    let insertados = 0;

    // 2. Inserta o actualiza cada producto
    productosActualizados.forEach((p) => {
      db.run(
        `UPDATE products 
         SET name = ?, sale_price = ?, stock = ?, min_stock = ? 
         WHERE barcode = ? OR internal_code = ?`,
        [p.nombre, p.precio, p.stock, p.min_stock, p.barcode, p.barcode],
        function (errUpd) {
          if (errUpd) {
            console.error(`Error actualizando ${p.barcode}:`, errUpd.message);
            comprobarFin();
          } else if (this.changes === 0) {
            // Si el producto no existía, lo inserta de cero
            db.run(
              `INSERT INTO products (barcode, internal_code, name, category, cost_price, sale_price, stock, min_stock) 
               VALUES (?, ?, ?, 'General', 0, ?, ?, ?)`,
              [p.barcode, p.barcode, p.nombre, p.precio, p.stock, p.min_stock],
              (errIns) => {
                if (errIns) {
                  console.error(`Error insertando ${p.barcode}:`, errIns.message);
                } else {
                  insertados++;
                }
                comprobarFin();
              }
            );
          } else {
            actualizados++;
            comprobarFin();
          }
        }
      );
    });

    function comprobarFin() {
      procesados++;
      if (procesados === productosActualizados.length) {
        console.log(`\n🎉 ¡ÉXITO TOTAL!`);
        console.log(`  - Productos actualizados: ${actualizados}`);
        console.log(`  - Productos nuevos insertados: ${insertados}`);
        console.log(`  - Total procesados en base de datos: ${procesados} de ${productosActualizados.length}`);
      }
    }
  });
});