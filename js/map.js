/* Seoul hospital map. The basemap is local, so no tile key is required.
 * Administrative boundaries: KOSTAT 2013, southkorea/seoul-maps (Lucy Park).
 * https://github.com/southkorea/seoul-maps/tree/master/kostat/2013/json
 * Modified: rounded coordinates and encoded as offsets. Apache 2.0, see below.
 */
(()=>{
"use strict";
const districts=[["강동구",[[4152,1575],[4188,1572],[4215,1599],[4244,1614],[4359,1656],[4493,1689],[4551,1709],[4668,1767],[4704,1765],[4761,1768],[4791,1779],[4775,1745],[4782,1715],[4800,1693],[4812,1664],[4817,1629],[4841,1581],[4835,1501],[4853,1489],[4848,1453],[4854,1426],[4836,1424],[4812,1438],[4777,1424],[4744,1428],[4683,1415],[4653,1422],[4557,1312],[4554,1265],[4515,1228],[4498,1193],[4479,1192],[4468,1166],[4467,1142],[4453,1146],[4212,1253],[4225,1275],[4253,1357],[4206,1381],[4117,1407],[4142,1447],[4160,1505],[4160,1558],[4152,1575]]],["송파구",[[3691,1223],[3750,1209],[3797,1208],[3864,1216],[3944,1240],[4009,1248],[4048,1312],[4117,1407],[4206,1381],[4253,1357],[4225,1275],[4212,1253],[4453,1146],[4467,1142],[4467,1128],[4446,1115],[4432,1095],[4421,1058],[4432,1026],[4474,1007],[4498,1005],[4522,1017],[4540,1003],[4609,989],[4635,974],[4620,940],[4622,916],[4604,878],[4589,861],[4539,848],[4515,775],[4515,756],[4486,738],[4442,737],[4411,706],[4363,721],[4328,726],[4331,689],[4375,665],[4348,651],[4308,651],[4273,667],[4273,642],[4244,624],[4244,644],[4227,676],[4138,796],[4144,807],[4112,857],[4078,886],[4043,907],[3989,930],[3805,978],[3765,986],[3719,1022],[3693,1172],[3686,1181],[3691,1223]]],["강남구",[[3587,1263],[3691,1223],[3686,1181],[3693,1172],[3719,1022],[3765,986],[3805,978],[3989,930],[4043,907],[4078,886],[4112,857],[4144,807],[4138,796],[4227,676],[4244,644],[4244,624],[4196,594],[4189,558],[4154,572],[4141,588],[4084,597],[4056,568],[4003,560],[3984,586],[3971,608],[3904,655],[3866,701],[3864,727],[3803,720],[3760,701],[3748,720],[3723,723],[3714,711],[3646,700],[3637,662],[3589,656],[3559,659],[3471,745],[3435,828],[3362,818],[3337,867],[3227,1100],[3204,1177],[3192,1201],[3140,1250],[3230,1323],[3270,1348],[3320,1361],[3481,1297],[3490,1314],[3512,1298],[3587,1263]]],["서초구",[[3140,1250],[3192,1201],[3204,1177],[3227,1100],[3337,867],[3362,818],[3435,828],[3471,745],[3559,659],[3589,656],[3637,662],[3646,700],[3714,711],[3723,723],[3748,720],[3760,701],[3803,720],[3864,727],[3866,701],[3904,655],[3971,608],[3984,586],[3967,560],[3972,537],[3958,533],[3947,509],[3929,500],[3905,464],[3905,430],[3862,412],[3844,384],[3769,396],[3738,390],[3741,372],[3767,360],[3760,343],[3736,332],[3727,294],[3734,281],[3689,273],[3678,262],[3632,273],[3600,273],[3542,257],[3520,275],[3496,280],[3485,307],[3419,357],[3380,363],[3375,384],[3403,419],[3396,436],[3399,466],[3383,488],[3392,518],[3388,538],[3370,554],[3357,587],[3368,610],[3334,630],[3282,557],[3226,534],[3183,526],[3132,526],[3111,546],[3084,594],[3074,598],[3055,645],[3001,646],[2984,639],[2993,611],[2989,594],[2953,586],[2907,553],[2896,576],[2903,627],[2890,650],[2866,669],[2846,700],[2837,739],[2850,936],[2872,972],[2832,995],[2824,1012],[2822,1093],[2846,1107],[2895,1109],[2915,1099],[3001,1139],[3058,1169],[3082,1188],[3102,1220],[3140,1250]]],["관악구",[[2837,739],[2846,700],[2866,669],[2890,650],[2903,627],[2896,576],[2907,553],[2848,539],[2829,502],[2784,477],[2761,448],[2731,447],[2665,428],[2662,394],[2652,382],[2615,380],[2605,367],[2553,367],[2474,348],[2444,348],[2415,332],[2404,346],[2406,375],[2377,404],[2331,429],[2331,453],[2308,474],[2253,516],[2245,539],[2189,550],[2168,549],[2164,587],[2150,612],[2158,625],[2137,638],[2103,698],[2128,708],[2141,742],[2116,754],[2118,781],[2028,765],[2016,775],[2053,822],[2081,822],[2153,844],[2192,866],[2264,872],[2287,913],[2298,922],[2335,904],[2367,903],[2384,894],[2437,894],[2492,913],[2540,896],[2560,882],[2588,887],[2633,906],[2629,880],[2644,844],[2634,807],[2726,726],[2790,738],[2837,739]]],["동작구",[[2822,1093],[2824,1012],[2832,995],[2872,972],[2850,936],[2837,739],[2790,738],[2726,726],[2634,807],[2644,844],[2629,880],[2633,906],[2588,887],[2560,882],[2540,896],[2492,913],[2437,894],[2384,894],[2367,903],[2335,904],[2298,922],[2287,913],[2264,872],[2192,866],[2153,844],[2081,822],[2053,822],[2146,936],[2218,949],[2232,993],[2275,1099],[2292,1102],[2281,1133],[2345,1129],[2441,1146],[2525,1172],[2555,1147],[2595,1125],[2667,1100],[2822,1093]]],["영등포구",[[1918,1474],[2028,1413],[2083,1392],[2313,1342],[2368,1334],[2457,1266],[2488,1242],[2500,1208],[2525,1172],[2441,1146],[2345,1129],[2281,1133],[2292,1102],[2275,1099],[2232,993],[2218,949],[2146,936],[2053,822],[2026,828],[1986,863],[1958,939],[1955,1003],[1959,1047],[1925,1088],[1816,1140],[1819,1194],[1826,1224],[1838,1235],[1890,1259],[1906,1279],[1921,1276],[1936,1303],[1934,1330],[1894,1406],[1883,1408],[1874,1435],[1918,1474]]],["금천구",[[2016,775],[2028,765],[2118,781],[2116,754],[2141,742],[2128,708],[2103,698],[2137,638],[2158,625],[2150,612],[2164,587],[2168,549],[2189,550],[2245,539],[2253,516],[2308,474],[2256,438],[2232,413],[2220,385],[2200,371],[2164,372],[2134,347],[2108,310],[2049,313],[2048,331],[2015,353],[2008,365],[2011,403],[2003,418],[1977,429],[1981,455],[1962,498],[1947,491],[1916,499],[1911,524],[1883,536],[1883,566],[1907,597],[1820,700],[1787,748],[1755,819],[1768,826],[1808,838],[1827,832],[1880,798],[1912,768],[1969,757],[2010,761],[2016,775]]],["구로구",[[1269,1055],[1312,1054],[1342,1024],[1385,997],[1427,1012],[1421,1027],[1469,1029],[1473,1052],[1508,1060],[1522,1073],[1550,1078],[1577,1064],[1602,1071],[1622,1039],[1645,1039],[1653,1024],[1680,1028],[1711,1020],[1743,1026],[1756,1057],[1805,1115],[1816,1140],[1925,1088],[1959,1047],[1955,1003],[1958,939],[1986,863],[2026,828],[2053,822],[2016,775],[2010,761],[1969,757],[1912,768],[1880,798],[1827,832],[1808,838],[1768,826],[1793,851],[1781,862],[1750,855],[1750,872],[1699,910],[1669,885],[1633,870],[1598,831],[1572,824],[1558,801],[1540,788],[1491,793],[1480,782],[1476,715],[1415,729],[1375,725],[1339,748],[1314,734],[1266,736],[1242,730],[1218,752],[1221,789],[1214,814],[1221,830],[1256,850],[1248,872],[1199,888],[1165,905],[1148,934],[1152,952],[1177,947],[1208,959],[1220,985],[1237,993],[1250,1030],[1247,1050],[1269,1055]]],["강서구",[[1598,1718],[1595,1683],[1605,1668],[1684,1631],[1800,1551],[1918,1474],[1874,1435],[1883,1408],[1872,1408],[1828,1451],[1761,1441],[1728,1449],[1664,1486],[1643,1417],[1658,1382],[1655,1338],[1661,1270],[1510,1251],[1426,1237],[1366,1337],[1372,1349],[1352,1390],[1325,1390],[1319,1415],[1302,1426],[1289,1391],[1242,1379],[1167,1378],[1125,1388],[1114,1403],[1054,1401],[1019,1376],[1009,1350],[969,1330],[958,1366],[969,1387],[939,1390],[939,1410],[908,1417],[888,1435],[820,1434],[776,1461],[732,1459],[698,1505],[670,1528],[707,1530],[715,1543],[788,1592],[789,1614],[767,1645],[799,1642],[825,1654],[847,1675],[840,1691],[850,1709],[917,1747],[954,1745],[952,1776],[959,1802],[980,1804],[1009,1854],[1029,1862],[1013,1884],[1015,1901],[997,1930],[991,1957],[1005,1983],[1020,1985],[1027,2013],[1039,2019],[1076,2009],[1181,1916],[1225,1880],[1289,1856],[1530,1728],[1598,1718]]],["양천구",[[1242,1379],[1289,1391],[1302,1426],[1319,1415],[1325,1390],[1352,1390],[1372,1349],[1366,1337],[1426,1237],[1510,1251],[1661,1270],[1655,1338],[1658,1382],[1643,1417],[1664,1486],[1728,1449],[1761,1441],[1828,1451],[1872,1408],[1883,1408],[1894,1406],[1934,1330],[1936,1303],[1921,1276],[1906,1279],[1890,1259],[1838,1235],[1826,1224],[1819,1194],[1816,1140],[1805,1115],[1756,1057],[1743,1026],[1711,1020],[1680,1028],[1653,1024],[1645,1039],[1622,1039],[1602,1071],[1577,1064],[1550,1078],[1522,1073],[1508,1060],[1473,1052],[1469,1029],[1421,1027],[1427,1012],[1385,997],[1342,1024],[1312,1054],[1269,1055],[1261,1078],[1267,1104],[1253,1134],[1276,1169],[1274,1200],[1305,1239],[1294,1268],[1277,1271],[1239,1320],[1242,1379]]],["마포구",[[2052,1741],[2037,1727],[2069,1706],[2219,1639],[2278,1625],[2303,1605],[2288,1582],[2287,1560],[2390,1523],[2431,1536],[2592,1547],[2608,1539],[2636,1561],[2652,1536],[2638,1525],[2645,1487],[2660,1469],[2640,1458],[2623,1435],[2606,1427],[2593,1390],[2534,1335],[2472,1321],[2457,1266],[2368,1334],[2313,1342],[2083,1392],[2028,1413],[1918,1474],[1800,1551],[1684,1631],[1605,1668],[1595,1683],[1598,1718],[1599,1728],[1638,1731],[1656,1739],[1677,1727],[1701,1746],[1728,1750],[1780,1768],[1792,1797],[1788,1813],[1811,1838],[1824,1868],[1843,1881],[1915,1820],[1953,1794],[1974,1787],[2002,1755],[2037,1731],[2052,1741]]],["서대문구",[[2525,2051],[2548,2038],[2556,2018],[2548,1976],[2562,1958],[2592,1955],[2584,1924],[2604,1887],[2605,1872],[2588,1819],[2618,1797],[2579,1779],[2557,1761],[2687,1631],[2717,1592],[2690,1585],[2657,1565],[2636,1561],[2608,1539],[2592,1547],[2431,1536],[2390,1523],[2287,1560],[2288,1582],[2303,1605],[2278,1625],[2219,1639],[2069,1706],[2037,1727],[2052,1741],[2146,1832],[2183,1828],[2179,1803],[2244,1812],[2260,1844],[2282,1844],[2302,1856],[2300,1877],[2310,1900],[2358,1936],[2428,1959],[2436,2003],[2445,2020],[2470,2020],[2492,2051],[2525,2051]]],["은평구",[[2739,2295],[2714,2274],[2616,2257],[2589,2226],[2543,2220],[2539,2188],[2528,2161],[2515,2149],[2525,2133],[2531,2093],[2519,2060],[2525,2051],[2492,2051],[2470,2020],[2445,2020],[2436,2003],[2428,1959],[2358,1936],[2310,1900],[2300,1877],[2302,1856],[2282,1844],[2260,1844],[2244,1812],[2179,1803],[2183,1828],[2146,1832],[2052,1741],[2037,1731],[2002,1755],[1974,1787],[1953,1794],[1915,1820],[1843,1881],[1872,1910],[1894,1910],[1875,1883],[1894,1858],[1935,1857],[1953,1864],[1991,1858],[2019,1871],[2011,1899],[2040,1923],[2032,1945],[2036,1966],[2024,2004],[2042,2010],[2040,2072],[2030,2100],[2055,2160],[2072,2165],[2094,2191],[2085,2212],[2108,2234],[2112,2256],[2086,2297],[2130,2331],[2123,2359],[2138,2382],[2146,2415],[2097,2435],[2104,2447],[2160,2419],[2234,2428],[2275,2447],[2310,2472],[2366,2478],[2391,2491],[2425,2538],[2457,2554],[2494,2561],[2498,2546],[2533,2522],[2565,2525],[2589,2499],[2597,2464],[2622,2455],[2642,2407],[2665,2403],[2709,2359],[2709,2337],[2739,2295]]],["노원구",[[4078,2180],[4036,2170],[4019,2153],[3983,2143],[3913,2170],[3880,2175],[3833,2163],[3735,2128],[3701,2128],[3673,2114],[3641,2116],[3563,2174],[3521,2216],[3500,2241],[3436,2285],[3460,2306],[3471,2341],[3523,2420],[3570,2380],[3580,2432],[3564,2481],[3562,2530],[3537,2578],[3534,2609],[3509,2663],[3512,2703],[3526,2746],[3540,2820],[3529,2842],[3567,2865],[3589,2868],[3637,2860],[3672,2871],[3715,2916],[3750,2917],[3795,2936],[3839,2936],[3864,2912],[3883,2875],[3971,2864],[3984,2830],[3948,2788],[3939,2764],[3957,2738],[3966,2707],[3977,2700],[3980,2674],[3962,2635],[3985,2591],[3979,2567],[3885,2527],[3950,2521],[3962,2500],[3944,2471],[3969,2428],[4002,2423],[4027,2429],[4101,2419],[4141,2374],[4145,2324],[4131,2278],[4074,2241],[4074,2224],[4056,2201],[4078,2180]]],["도봉구",[[3529,2842],[3540,2820],[3526,2746],[3512,2703],[3509,2663],[3534,2609],[3537,2578],[3562,2530],[3564,2481],[3580,2432],[3570,2380],[3523,2420],[3471,2341],[3460,2306],[3436,2285],[3406,2311],[3391,2340],[3366,2351],[3348,2388],[3295,2423],[3266,2447],[3223,2463],[3177,2463],[3153,2477],[3147,2494],[3160,2562],[3173,2588],[3178,2639],[3206,2672],[3187,2699],[3160,2726],[3140,2765],[3107,2769],[3104,2819],[3110,2844],[3102,2863],[3110,2919],[3141,2955],[3165,2955],[3180,2983],[3214,2986],[3242,2968],[3270,2967],[3302,2978],[3313,2962],[3318,2934],[3333,2901],[3345,2890],[3379,2894],[3438,2926],[3451,2910],[3477,2896],[3511,2912],[3529,2842]]],["강북구",[[3104,2819],[3107,2769],[3140,2765],[3160,2726],[3187,2699],[3206,2672],[3178,2639],[3173,2588],[3160,2562],[3147,2494],[3153,2477],[3177,2463],[3223,2463],[3266,2447],[3295,2423],[3348,2388],[3366,2351],[3391,2340],[3406,2311],[3436,2285],[3500,2241],[3521,2216],[3489,2197],[3461,2159],[3420,2128],[3389,2097],[3325,2063],[3323,2095],[3285,2099],[3243,2085],[3214,2110],[3169,2128],[3128,2137],[3106,2157],[3096,2182],[3100,2211],[3021,2230],[2987,2263],[2961,2272],[2953,2292],[2934,2292],[2877,2327],[2867,2338],[2883,2374],[2854,2408],[2871,2432],[2858,2470],[2833,2495],[2817,2521],[2821,2538],[2871,2565],[2903,2610],[2949,2622],[2958,2651],[2962,2694],[2951,2748],[2938,2767],[2960,2775],[3000,2810],[3057,2823],[3104,2819]]],["성북구",[[2772,2286],[2794,2307],[2836,2319],[2867,2338],[2877,2327],[2934,2292],[2953,2292],[2961,2272],[2987,2263],[3021,2230],[3100,2211],[3096,2182],[3106,2157],[3128,2137],[3169,2128],[3214,2110],[3243,2085],[3285,2099],[3323,2095],[3325,2063],[3389,2097],[3420,2128],[3461,2159],[3489,2197],[3521,2216],[3563,2174],[3641,2116],[3673,2114],[3701,2128],[3735,2128],[3738,2040],[3726,2065],[3707,2065],[3708,2041],[3675,2027],[3642,2023],[3613,1982],[3595,1987],[3541,1972],[3524,1983],[3498,1935],[3461,1935],[3427,1924],[3412,1885],[3385,1871],[3312,1796],[3253,1752],[3240,1761],[3204,1758],[3185,1790],[3168,1794],[3109,1777],[3091,1793],[3090,1825],[3080,1841],[3045,1863],[3030,1896],[2977,1894],[2965,1885],[2935,1886],[2886,1897],[2860,1911],[2841,1931],[2837,1964],[2870,1966],[2898,1984],[2880,2043],[2891,2078],[2888,2119],[2849,2139],[2830,2200],[2813,2218],[2816,2264],[2788,2261],[2772,2286]]],["중랑구",[[3735,2128],[3833,2163],[3880,2175],[3913,2170],[3983,2143],[4019,2153],[4036,2170],[4078,2180],[4135,2179],[4192,2150],[4188,2134],[4197,2089],[4188,2061],[4204,2048],[4201,2018],[4159,1972],[4162,1962],[4205,1922],[4199,1912],[4155,1905],[4126,1864],[4114,1819],[4036,1810],[4049,1790],[4048,1755],[4032,1729],[4030,1708],[4016,1697],[3933,1668],[3855,1686],[3807,1691],[3803,1752],[3791,1786],[3733,1860],[3715,1934],[3722,1954],[3746,1983],[3748,2000],[3738,2040],[3735,2128]]],["동대문구",[[3253,1752],[3312,1796],[3385,1871],[3412,1885],[3427,1924],[3461,1935],[3498,1935],[3524,1983],[3541,1972],[3595,1987],[3613,1982],[3642,2023],[3675,2027],[3708,2041],[3707,2065],[3726,2065],[3738,2040],[3748,2000],[3746,1983],[3722,1954],[3715,1934],[3733,1860],[3791,1786],[3803,1752],[3807,1691],[3742,1572],[3729,1578],[3615,1594],[3603,1599],[3501,1676],[3443,1702],[3400,1701],[3348,1675],[3318,1671],[3255,1689],[3253,1752]]],["광진구",[[3807,1691],[3855,1686],[3933,1668],[4016,1697],[4030,1708],[4063,1681],[4055,1669],[4041,1596],[4033,1572],[4127,1570],[4152,1575],[4160,1558],[4160,1505],[4142,1447],[4117,1407],[4048,1312],[4009,1248],[3944,1240],[3864,1216],[3797,1208],[3750,1209],[3691,1223],[3587,1263],[3690,1444],[3758,1566],[3742,1572],[3807,1691]]],["성동구",[[3255,1689],[3318,1671],[3348,1675],[3400,1701],[3443,1702],[3501,1676],[3603,1599],[3615,1594],[3729,1578],[3742,1572],[3758,1566],[3690,1444],[3587,1263],[3512,1298],[3490,1314],[3481,1297],[3320,1361],[3270,1348],[3230,1323],[3169,1361],[3116,1368],[3104,1391],[3107,1412],[3117,1453],[3138,1457],[3189,1506],[3195,1532],[3217,1547],[3250,1551],[3258,1584],[3284,1602],[3288,1622],[3257,1624],[3255,1689]]],["용산구",[[3107,1412],[3104,1391],[3116,1368],[3169,1361],[3230,1323],[3140,1250],[3102,1220],[3082,1188],[3058,1169],[3001,1139],[2915,1099],[2895,1109],[2846,1107],[2822,1093],[2667,1100],[2595,1125],[2555,1147],[2525,1172],[2500,1208],[2488,1242],[2457,1266],[2472,1321],[2534,1335],[2593,1390],[2606,1427],[2623,1435],[2640,1458],[2660,1469],[2645,1487],[2678,1513],[2743,1511],[2786,1503],[2793,1522],[2826,1506],[2858,1502],[2875,1509],[2899,1487],[2924,1486],[2974,1444],[3006,1471],[3048,1468],[3063,1476],[3069,1434],[3094,1410],[3107,1412]]],["중구",[[3255,1689],[3257,1624],[3288,1622],[3284,1602],[3258,1584],[3250,1551],[3217,1547],[3195,1532],[3189,1506],[3138,1457],[3117,1453],[3107,1412],[3094,1410],[3069,1434],[3063,1476],[3048,1468],[3006,1471],[2974,1444],[2924,1486],[2899,1487],[2875,1509],[2858,1502],[2826,1506],[2793,1522],[2786,1503],[2743,1511],[2678,1513],[2645,1487],[2638,1525],[2652,1536],[2636,1561],[2657,1565],[2690,1585],[2717,1592],[2687,1631],[2711,1654],[2750,1664],[2799,1665],[2910,1653],[2988,1659],[3037,1668],[3179,1670],[3225,1689],[3255,1689]]],["종로구",[[2739,2295],[2772,2286],[2788,2261],[2816,2264],[2813,2218],[2830,2200],[2849,2139],[2888,2119],[2891,2078],[2880,2043],[2898,1984],[2870,1966],[2837,1964],[2841,1931],[2860,1911],[2886,1897],[2935,1886],[2965,1885],[2977,1894],[3030,1896],[3045,1863],[3080,1841],[3090,1825],[3091,1793],[3109,1777],[3168,1794],[3185,1790],[3204,1758],[3240,1761],[3253,1752],[3255,1689],[3225,1689],[3179,1670],[3037,1668],[2988,1659],[2910,1653],[2799,1665],[2750,1664],[2711,1654],[2687,1631],[2557,1761],[2579,1779],[2618,1797],[2588,1819],[2605,1872],[2604,1887],[2584,1924],[2592,1955],[2562,1958],[2548,1976],[2556,2018],[2548,2038],[2525,2051],[2519,2060],[2531,2093],[2525,2133],[2515,2149],[2528,2161],[2539,2188],[2543,2220],[2589,2226],[2616,2257],[2714,2274],[2739,2295]]]].map(([name,points])=>[name,points.map(([x,y])=>[37.4+y/1e4,126.7+x/1e4])]);
const grades={"권역응급의료센터":["#ed4256",8],"지역응급의료센터":["#ff914a",6.5],"지역응급의료기관":["#e3b135",5.5],"응급실운영신고기관":["#8391a9",5]};
const box=document.querySelector('#map');
const style=document.createElement('style');
style.textContent='#map{background:#0c1622;position:relative;height:clamp(410px,60vh,595px);isolation:isolate}.er-tools{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:16px 0 10px}.er-tools select,.er-tools button{background:#172232;color:#f1f5fa;border:1px solid #485568;max-width:100%;border-radius:7px;font:inherit;font-size:14px;padding:8px 12px;cursor:pointer}.er-tools select{flex:1;min-width:140px}.er-tools button:hover{background:#284463}.er-note{font-size:13px;line-height:1.7;color:#acbaca;margin:10px 0}.er-note a{color:#89c6fc}.er-label{color:#c0d0df;font:600 12px sans-serif;white-space:nowrap;text-align:center;text-shadow:0 1px 4px #051223;pointer-events:none}.leaflet-popup-content{line-height:1.65;font-family:inherit}.er-info{font-size:14px;line-height:1.7;margin:10px 0;color:#f0f6fc}.er-tools button:focus-visible,#map path:focus-visible{outline:2px solid white}.er-static{width:100%;height:100%}.er-static circle{cursor:pointer}';
document.head.append(style);
function el(tag,cls,txt){const e=document.createElement(tag);e.className=cls;e.textContent=txt;return e;}
const tools=el('div','er-tools',''), note=el('p','er-note',''), info=el('p','er-info','');
const choice=el('select','',''),reset=el('button','','전체 보기');
choice.setAttribute('aria-label','응급의료기관 선택');info.setAttribute('aria-live','polite');
tools.append(choice,reset);box.before(tools);box.after(info,note);
box.setAttribute('aria-label','서울 응급의료기관 분포 지도');
const show=(h)=>{info.textContent=h ? [h.name,h.grade,h.addr,'조사 당시 가용 병상 '+(h.beds==null?'정보 없음':h.beds+'개')].join(' · ') : '지도에서 점을 누르거나 목록에서 기관을 선택하세요.';choice.value=h?.id||'';};
const grade=h=>grades[h.grade]||['#8993a3',5];
function staticMap(rows){
 const ns='http://www.w3.org/2000/svg',root=document.createElementNS(ns,'svg');
 root.setAttribute('viewBox','0 0 740 610');root.setAttribute('class','er-static');box.replaceChildren(root);
 const xy=([a,b])=>[(b-126.735)*1510,(37.724-a)*1900];
 const add=(tag,attrs)=>{const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);root.append(e);return e;};
 for(const [n,p] of districts){const f=add('polygon',{points:p.map(xy).join(' '),fill:'#1d3449',stroke:'#62829e'});f.setAttribute('aria-label',n);}
 for (const h of rows){const [cx,cy]=xy([h.lat,h.lon]);const [fill,r]=grade(h);const pin=add('circle',{cx,cy,fill,r,stroke:'white'});pin.onclick=()=>show(h);}
 choice.onchange=()=>show(rows.find(h=>h.id===choice.value));reset.onclick=()=>show(null);
}
function draw(rows){
 const map=L.map(box,{zoomSnap:0.25,minZoom:9,maxZoom:17,scrollWheelZoom:false,attributionControl:false});
 const labels=L.layerGroup();
 const bounds=L.latLngBounds([]);
 const labelPane=map.createPane('districtNames');labelPane.style.zIndex=390;labelPane.style.pointerEvents='none';
 for(const [n,points] of districts){
   const poly=L.polygon(points,{pane:'districtNames',color:'#62829e',weight:1.05,fillColor:'#1b344b',fillOpacity:1,interactive:false}).addTo(map);
   bounds.extend(poly.getBounds());
   const center=poly.getBounds().getCenter();
   L.marker(center,{pane:'districtNames',icon:L.divIcon({className:'er-label',html:n,iconSize:[74,18]}),interactive:false,keyboard:false}).addTo(labels);
 }
 const fit=()=>map.fitBounds(bounds,{padding:[17,17],animate:false});
 fit();labels.addTo(map);
 const markers=new Map();
 for(const h of rows){
  const [fillColor,radius]=grade(h);
  const marker=L.circleMarker([h.lat,h.lon],{radius,fillColor,color:'#f5fafc',weight:1.5,fillOpacity:.95}).addTo(map);
  const card=el('div','','');
  card.append(el('strong','',h.name),el('div','',h.grade),el('div','',h.addr),el('small','','조사 시점 자료 · 실시간 정보 아님'));
  marker.bindPopup(card,{maxWidth:235}).on('click',()=>show(h));
  marker.getElement().setAttribute('aria-label',h.name);
  markers.set(h.id,marker);
 }
 const showLabels=()=>{if(map.getZoom()<11){labels.remove();}else if(!map.hasLayer(labels))labels.addTo(map);};
 map.on('zoomend',showLabels);showLabels();
 choice.onchange=()=>{const id=choice.value,m=markers.get(id);if(!m){reset.click();return;}show(rows.find(h=>h.id===id));map.setView(m.getLatLng(),13,{animate:false});m.openPopup();};
 reset.onclick=()=>{map.closePopup();fit();show(null);};
 if(window.ResizeObserver)new ResizeObserver(()=>{map.invalidateSize();if(!choice.value)fit();}).observe(box);
}
async function start(){
 const resp=await fetch('data/er_map.json');if(!resp.ok)throw Error('data');
 const raw=await resp.json(),rows=raw.filter(h=>/^서울(?:특별시)?\s/.test(h.addr)&&Number.isFinite(h.lat)&&Number.isFinite(h.lon));
 if(!rows.length)throw Error('empty');
 choice.add(new Option('서울 '+rows.length+'곳 · 기관 선택',''));
 for(const h of [...rows].sort((a,b)=>a.name.localeCompare(b.name,'ko')))choice.add(new Option(h.name,h.id));
 note.textContent='조사 당시 자료로 실시간 수용 여부를 알 수 없습니다. 원자료 '+raw.length+'곳 중 서울 소재 '+rows.length+'곳만 표시했습니다. ';
 const src=el('a','','자치구 경계 · 통계청 2013 / southkorea');src.href='https://github.com/southkorea/seoul-maps';src.target='_blank';src.rel='noopener noreferrer';note.append(src);
 show(null);
 if(window.L?.map){try{draw(rows);return;}catch(err){console.warn('기본 지도 표시',err);}}
 staticMap(rows);
}
start().catch(()=>{tools.hidden=true;info.textContent='지도 자료를 불러오지 못했습니다. 페이지를 새로고침해 주세요.';});
})();
/*

                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "[]"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright [yyyy] [name of copyright owner]

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       https://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.

*/
