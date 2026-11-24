window.DECOUPLING = {
  "meta": {
    "version": "v1",
    "base_year": 2012,
    "last_year": 2024,
    "ghg_measure": "Total greenhouse gases, tonnes CO2 equivalent",
    "gva_measure": "Gross value added at constant basic prices, euro",
    "sources": [
      "CSO EAA17",
      "CSO NA033"
    ],
    "generated": "2026-11-24",
    "sector_level": "NACE Rev. 2 sections A–S",
    "source_files": [
      {
        "path": "processing/data/raw/EAA17_raw.csv",
        "sha256": "c8cf353dd3ff7a05630cd6ded70d9ea0223de28084102c99471b57d790fbc892"
      },
      {
        "path": "processing/data/raw/NA033_raw.csv",
        "sha256": "23042c29e40c7c4be8d69e994220e33fa65e8901bf2e23a335b7ea0ad4132c26"
      }
    ]
  },
  "sectors": [
    {
      "id": "a",
      "name": "Agriculture, forestry and fishing",
      "short": "Agriculture",
      "highlight": true,
      "status": "relative",
      "ghg_share_last_year": 0.33574,
      "series": [
        {
          "year": 2012,
          "gva_index": 100.0,
          "ghg_index": 100.0,
          "gva_value": 2258000000.0,
          "ghg_value": 18963270.4
        },
        {
          "year": 2013,
          "gva_index": 103.37,
          "ghg_index": 103.13,
          "gva_value": 2334000000.0,
          "ghg_value": 19556334.2
        },
        {
          "year": 2014,
          "gva_index": 132.33,
          "ghg_index": 103.47,
          "gva_value": 2988000000.0,
          "ghg_value": 19621597.9
        },
        {
          "year": 2015,
          "gva_index": 140.66,
          "ghg_index": 105.58,
          "gva_value": 3176000000.0,
          "ghg_value": 20022120.3
        },
        {
          "year": 2016,
          "gva_index": 155.93,
          "ghg_index": 108.74,
          "gva_value": 3521000000.0,
          "ghg_value": 20619901.4
        },
        {
          "year": 2017,
          "gva_index": 170.24,
          "ghg_index": 112.04,
          "gva_value": 3844000000.0,
          "ghg_value": 21247243.5
        },
        {
          "year": 2018,
          "gva_index": 162.36,
          "ghg_index": 113.53,
          "gva_value": 3666000000.0,
          "ghg_value": 21529472.9
        },
        {
          "year": 2019,
          "gva_index": 200.97,
          "ghg_index": 113.1,
          "gva_value": 4538000000.0,
          "ghg_value": 21447361.0
        },
        {
          "year": 2020,
          "gva_index": 201.73,
          "ghg_index": 114.59,
          "gva_value": 4555000000.0,
          "ghg_value": 21730572.2
        },
        {
          "year": 2021,
          "gva_index": 210.23,
          "ghg_index": 116.62,
          "gva_value": 4747000000.0,
          "ghg_value": 22115200.1
        },
        {
          "year": 2022,
          "gva_index": 231.4,
          "ghg_index": 115.75,
          "gva_value": 5225000000.0,
          "ghg_value": 21949963.9
        },
        {
          "year": 2023,
          "gva_index": 252.92,
          "ghg_index": 110.27,
          "gva_value": 5711000000.0,
          "ghg_value": 20911499.5
        },
        {
          "year": 2024,
          "gva_index": 256.64,
          "ghg_index": 108.48,
          "gva_value": 5795000000.0,
          "ghg_value": 20572132.1
        }
      ]
    },
    {
      "id": "b",
      "name": "Mining and quarrying",
      "short": "Mining",
      "highlight": false,
      "status": "absolute",
      "ghg_share_last_year": 0.000717,
      "series": [
        {
          "year": 2012,
          "gva_index": 100.0,
          "ghg_index": 100.0,
          "gva_value": 208000000.0,
          "ghg_value": 80835.3
        },
        {
          "year": 2013,
          "gva_index": 144.23,
          "ghg_index": 111.89,
          "gva_value": 300000000.0,
          "ghg_value": 90450.0
        },
        {
          "year": 2014,
          "gva_index": 131.73,
          "ghg_index": 107.7,
          "gva_value": 274000000.0,
          "ghg_value": 87062.4
        },
        {
          "year": 2015,
          "gva_index": 108.65,
          "ghg_index": 103.4,
          "gva_value": 226000000.0,
          "ghg_value": 83581.0
        },
        {
          "year": 2016,
          "gva_index": 95.19,
          "ghg_index": 107.12,
          "gva_value": 198000000.0,
          "ghg_value": 86593.8
        },
        {
          "year": 2017,
          "gva_index": 89.42,
          "ghg_index": 105.86,
          "gva_value": 186000000.0,
          "ghg_value": 85571.9
        },
        {
          "year": 2018,
          "gva_index": 65.38,
          "ghg_index": 115.46,
          "gva_value": 136000000.0,
          "ghg_value": 93330.5
        },
        {
          "year": 2019,
          "gva_index": 78.85,
          "ghg_index": 119.67,
          "gva_value": 164000000.0,
          "ghg_value": 96731.7
        },
        {
          "year": 2020,
          "gva_index": 143.27,
          "ghg_index": 67.51,
          "gva_value": 298000000.0,
          "ghg_value": 54575.1
        },
        {
          "year": 2021,
          "gva_index": 234.13,
          "ghg_index": 53.17,
          "gva_value": 487000000.0,
          "ghg_value": 42977.6
        },
        {
          "year": 2022,
          "gva_index": 258.65,
          "ghg_index": 50.89,
          "gva_value": 538000000.0,
          "ghg_value": 41133.8
        },
        {
          "year": 2023,
          "gva_index": 215.38,
          "ghg_index": 52.96,
          "gva_value": 448000000.0,
          "ghg_value": 42806.7
        },
        {
          "year": 2024,
          "gva_index": 241.35,
          "ghg_index": 54.34,
          "gva_value": 502000000.0,
          "ghg_value": 43922.1
        }
      ]
    },
    {
      "id": "c",
      "name": "Manufacturing",
      "short": "Manufacturing",
      "highlight": true,
      "status": "relative",
      "ghg_share_last_year": 0.104834,
      "series": [
        {
          "year": 2012,
          "gva_index": 100.0,
          "ghg_index": 100.0,
          "gva_value": 50612000000.0,
          "ghg_value": 5908210.3
        },
        {
          "year": 2013,
          "gva_index": 94.26,
          "ghg_index": 104.29,
          "gva_value": 47706000000.0,
          "ghg_value": 6161502.5
        },
        {
          "year": 2014,
          "gva_index": 106.32,
          "ghg_index": 110.77,
          "gva_value": 53810000000.0,
          "ghg_value": 6544741.6
        },
        {
          "year": 2015,
          "gva_index": 195.01,
          "ghg_index": 116.25,
          "gva_value": 98697000000.0,
          "ghg_value": 6868413.8
        },
        {
          "year": 2016,
          "gva_index": 192.54,
          "ghg_index": 119.24,
          "gva_value": 97446000000.0,
          "ghg_value": 7045120.1
        },
        {
          "year": 2017,
          "gva_index": 199.36,
          "ghg_index": 122.79,
          "gva_value": 100902000000.0,
          "ghg_value": 7254915.6
        },
        {
          "year": 2018,
          "gva_index": 221.38,
          "ghg_index": 126.89,
          "gva_value": 112043000000.0,
          "ghg_value": 7496961.0
        },
        {
          "year": 2019,
          "gva_index": 225.44,
          "ghg_index": 124.78,
          "gva_value": 114098000000.0,
          "ghg_value": 7372370.7
        },
        {
          "year": 2020,
          "gva_index": 275.35,
          "ghg_index": 122.32,
          "gva_value": 139360000000.0,
          "ghg_value": 7226836.4
        },
        {
          "year": 2021,
          "gva_index": 343.31,
          "ghg_index": 129.3,
          "gva_value": 173757000000.0,
          "ghg_value": 7639190.5
        },
        {
          "year": 2022,
          "gva_index": 401.6,
          "ghg_index": 122.78,
          "gva_value": 203259000000.0,
          "ghg_value": 7254036.8
        },
        {
          "year": 2023,
          "gva_index": 322.07,
          "ghg_index": 115.2,
          "gva_value": 163008000000.0,
          "ghg_value": 6806490.8
        },
        {
          "year": 2024,
          "gva_index": 324.15,
          "ghg_index": 108.72,
          "gva_value": 164057000000.0,
          "ghg_value": 6423582.3
        }
      ]
    },
    {
      "id": "d",
      "name": "Electricity, gas, steam and air conditioning supply",
      "short": "Electricity and gas",
      "highlight": true,
      "status": "absolute",
      "ghg_share_last_year": 0.113801,
      "series": [
        {
          "year": 2012,
          "gva_index": 100.0,
          "ghg_index": 100.0,
          "gva_value": 3593000000.0,
          "ghg_value": 12444863.5
        },
        {
          "year": 2013,
          "gva_index": 93.65,
          "ghg_index": 89.08,
          "gva_value": 3365000000.0,
          "ghg_value": 11085861.7
        },
        {
          "year": 2014,
          "gva_index": 107.18,
          "ghg_index": 87.96,
          "gva_value": 3851000000.0,
          "ghg_value": 10946662.7
        },
        {
          "year": 2015,
          "gva_index": 106.21,
          "ghg_index": 92.35,
          "gva_value": 3816000000.0,
          "ghg_value": 11492832.3
        },
        {
          "year": 2016,
          "gva_index": 108.96,
          "ghg_index": 98.41,
          "gva_value": 3915000000.0,
          "ghg_value": 12247034.2
        },
        {
          "year": 2017,
          "gva_index": 119.65,
          "ghg_index": 91.97,
          "gva_value": 4299000000.0,
          "ghg_value": 11444987.2
        },
        {
          "year": 2018,
          "gva_index": 124.99,
          "ghg_index": 81.29,
          "gva_value": 4491000000.0,
          "ghg_value": 10116340.4
        },
        {
          "year": 2019,
          "gva_index": 120.4,
          "ghg_index": 71.72,
          "gva_value": 4326000000.0,
          "ghg_value": 8925965.2
        },
        {
          "year": 2020,
          "gva_index": 143.75,
          "ghg_index": 66.43,
          "gva_value": 5165000000.0,
          "ghg_value": 8266510.0
        },
        {
          "year": 2021,
          "gva_index": 99.64,
          "ghg_index": 78.87,
          "gva_value": 3580000000.0,
          "ghg_value": 9815217.0
        },
        {
          "year": 2022,
          "gva_index": 69.0,
          "ghg_index": 77.46,
          "gva_value": 2479000000.0,
          "ghg_value": 9639750.5
        },
        {
          "year": 2023,
          "gva_index": 122.49,
          "ghg_index": 60.71,
          "gva_value": 4401000000.0,
          "ghg_value": 7554891.1
        },
        {
          "year": 2024,
          "gva_index": 114.14,
          "ghg_index": 56.03,
          "gva_value": 4101000000.0,
          "ghg_value": 6973025.3
        }
      ]
    },
    {
      "id": "e",
      "name": "Water supply; sewerage, waste management and remediation activities",
      "short": "Water and waste",
      "highlight": false,
      "status": "none",
      "ghg_share_last_year": 0.0182,
      "series": [
        {
          "year": 2012,
          "gva_index": 100.0,
          "ghg_index": 100.0,
          "gva_value": 1545000000.0,
          "ghg_value": 668437.9
        },
        {
          "year": 2013,
          "gva_index": 99.42,
          "ghg_index": 125.46,
          "gva_value": 1536000000.0,
          "ghg_value": 838644.8
        },
        {
          "year": 2014,
          "gva_index": 108.87,
          "ghg_index": 158.59,
          "gva_value": 1682000000.0,
          "ghg_value": 1060098.4
        },
        {
          "year": 2015,
          "gva_index": 110.68,
          "ghg_index": 189.39,
          "gva_value": 1710000000.0,
          "ghg_value": 1265947.1
        },
        {
          "year": 2016,
          "gva_index": 114.24,
          "ghg_index": 188.01,
          "gva_value": 1765000000.0,
          "ghg_value": 1256741.8
        },
        {
          "year": 2017,
          "gva_index": 116.63,
          "ghg_index": 192.36,
          "gva_value": 1802000000.0,
          "ghg_value": 1285798.6
        },
        {
          "year": 2018,
          "gva_index": 130.49,
          "ghg_index": 189.86,
          "gva_value": 2016000000.0,
          "ghg_value": 1269068.7
        },
        {
          "year": 2019,
          "gva_index": 153.79,
          "ghg_index": 194.38,
          "gva_value": 2376000000.0,
          "ghg_value": 1299288.1
        },
        {
          "year": 2020,
          "gva_index": 136.63,
          "ghg_index": 189.94,
          "gva_value": 2111000000.0,
          "ghg_value": 1269609.3
        },
        {
          "year": 2021,
          "gva_index": 133.4,
          "ghg_index": 173.26,
          "gva_value": 2061000000.0,
          "ghg_value": 1158147.2
        },
        {
          "year": 2022,
          "gva_index": 132.04,
          "ghg_index": 172.26,
          "gva_value": 2040000000.0,
          "ghg_value": 1151468.4
        },
        {
          "year": 2023,
          "gva_index": 140.26,
          "ghg_index": 167.02,
          "gva_value": 2167000000.0,
          "ghg_value": 1116454.6
        },
        {
          "year": 2024,
          "gva_index": 148.87,
          "ghg_index": 166.83,
          "gva_value": 2300000000.0,
          "ghg_value": 1115165.1
        }
      ]
    },
    {
      "id": "f",
      "name": "Construction",
      "short": "Construction",
      "highlight": false,
      "status": "none",
      "ghg_share_last_year": 0.020802,
      "series": [
        {
          "year": 2012,
          "gva_index": 100.0,
          "ghg_index": 100.0,
          "gva_value": 8643000000.0,
          "ghg_value": 411193.6
        },
        {
          "year": 2013,
          "gva_index": 117.79,
          "ghg_index": 134.36,
          "gva_value": 10181000000.0,
          "ghg_value": 552483.8
        },
        {
          "year": 2014,
          "gva_index": 122.68,
          "ghg_index": 142.76,
          "gva_value": 10603000000.0,
          "ghg_value": 587018.1
        },
        {
          "year": 2015,
          "gva_index": 127.74,
          "ghg_index": 161.46,
          "gva_value": 11041000000.0,
          "ghg_value": 663901.7
        },
        {
          "year": 2016,
          "gva_index": 135.59,
          "ghg_index": 180.57,
          "gva_value": 11719000000.0,
          "ghg_value": 742508.5
        },
        {
          "year": 2017,
          "gva_index": 148.02,
          "ghg_index": 242.4,
          "gva_value": 12793000000.0,
          "ghg_value": 996725.6
        },
        {
          "year": 2018,
          "gva_index": 161.04,
          "ghg_index": 264.83,
          "gva_value": 13919000000.0,
          "ghg_value": 1088959.0
        },
        {
          "year": 2019,
          "gva_index": 168.68,
          "ghg_index": 239.06,
          "gva_value": 14579000000.0,
          "ghg_value": 982985.3
        },
        {
          "year": 2020,
          "gva_index": 147.96,
          "ghg_index": 228.11,
          "gva_value": 12788000000.0,
          "ghg_value": 937980.5
        },
        {
          "year": 2021,
          "gva_index": 157.73,
          "ghg_index": 279.31,
          "gva_value": 13633000000.0,
          "ghg_value": 1148513.8
        },
        {
          "year": 2022,
          "gva_index": 166.72,
          "ghg_index": 241.84,
          "gva_value": 14410000000.0,
          "ghg_value": 994441.5
        },
        {
          "year": 2023,
          "gva_index": 169.26,
          "ghg_index": 303.57,
          "gva_value": 14629000000.0,
          "ghg_value": 1248271.5
        },
        {
          "year": 2024,
          "gva_index": 170.58,
          "ghg_index": 309.97,
          "gva_value": 14743000000.0,
          "ghg_value": 1274592.1
        }
      ]
    },
    {
      "id": "g",
      "name": "Wholesale and retail trade; repair of motor vehicles and motorcycles",
      "short": "Wholesale and retail",
      "highlight": false,
      "status": "relative",
      "ghg_share_last_year": 0.018352,
      "series": [
        {
          "year": 2012,
          "gva_index": 100.0,
          "ghg_index": 100.0,
          "gva_value": 20716000000.0,
          "ghg_value": 762585.2
        },
        {
          "year": 2013,
          "gva_index": 100.76,
          "ghg_index": 117.27,
          "gva_value": 20873000000.0,
          "ghg_value": 894289.5
        },
        {
          "year": 2014,
          "gva_index": 107.72,
          "ghg_index": 138.35,
          "gva_value": 22316000000.0,
          "ghg_value": 1055031.3
        },
        {
          "year": 2015,
          "gva_index": 115.8,
          "ghg_index": 143.82,
          "gva_value": 23990000000.0,
          "ghg_value": 1096785.7
        },
        {
          "year": 2016,
          "gva_index": 123.83,
          "ghg_index": 146.33,
          "gva_value": 25652000000.0,
          "ghg_value": 1115857.7
        },
        {
          "year": 2017,
          "gva_index": 129.67,
          "ghg_index": 132.28,
          "gva_value": 26862000000.0,
          "ghg_value": 1008774.9
        },
        {
          "year": 2018,
          "gva_index": 134.31,
          "ghg_index": 126.03,
          "gva_value": 27824000000.0,
          "ghg_value": 961070.5
        },
        {
          "year": 2019,
          "gva_index": 137.48,
          "ghg_index": 131.8,
          "gva_value": 28480000000.0,
          "ghg_value": 1005055.8
        },
        {
          "year": 2020,
          "gva_index": 130.9,
          "ghg_index": 118.85,
          "gva_value": 27118000000.0,
          "ghg_value": 906368.3
        },
        {
          "year": 2021,
          "gva_index": 153.71,
          "ghg_index": 135.38,
          "gva_value": 31842000000.0,
          "ghg_value": 1032388.1
        },
        {
          "year": 2022,
          "gva_index": 162.22,
          "ghg_index": 158.72,
          "gva_value": 33606000000.0,
          "ghg_value": 1210413.2
        },
        {
          "year": 2023,
          "gva_index": 167.08,
          "ghg_index": 138.52,
          "gva_value": 34612000000.0,
          "ghg_value": 1056321.0
        },
        {
          "year": 2024,
          "gva_index": 165.63,
          "ghg_index": 147.46,
          "gva_value": 34312000000.0,
          "ghg_value": 1124479.5
        }
      ]
    },
    {
      "id": "h",
      "name": "Transportation and storage",
      "short": "Transport",
      "highlight": true,
      "status": "none",
      "ghg_share_last_year": 0.35389,
      "series": [
        {
          "year": 2012,
          "gva_index": 100.0,
          "ghg_index": 100.0,
          "gva_value": 12668000000.0,
          "ghg_value": 12699373.1
        },
        {
          "year": 2013,
          "gva_index": 99.6,
          "ghg_index": 100.61,
          "gva_value": 12617000000.0,
          "ghg_value": 12776647.4
        },
        {
          "year": 2014,
          "gva_index": 103.89,
          "ghg_index": 124.75,
          "gva_value": 13161000000.0,
          "ghg_value": 15842159.3
        },
        {
          "year": 2015,
          "gva_index": 109.63,
          "ghg_index": 130.08,
          "gva_value": 13888000000.0,
          "ghg_value": 16519119.5
        },
        {
          "year": 2016,
          "gva_index": 115.79,
          "ghg_index": 152.35,
          "gva_value": 14668000000.0,
          "ghg_value": 19347091.5
        },
        {
          "year": 2017,
          "gva_index": 118.71,
          "ghg_index": 171.74,
          "gva_value": 15038000000.0,
          "ghg_value": 21809582.4
        },
        {
          "year": 2018,
          "gva_index": 125.32,
          "ghg_index": 181.42,
          "gva_value": 15876000000.0,
          "ghg_value": 23039540.3
        },
        {
          "year": 2019,
          "gva_index": 130.92,
          "ghg_index": 184.35,
          "gva_value": 16585000000.0,
          "ghg_value": 23411736.1
        },
        {
          "year": 2020,
          "gva_index": 82.79,
          "ghg_index": 86.11,
          "gva_value": 10488000000.0,
          "ghg_value": 10935315.4
        },
        {
          "year": 2021,
          "gva_index": 84.82,
          "ghg_index": 88.9,
          "gva_value": 10745000000.0,
          "ghg_value": 11290015.6
        },
        {
          "year": 2022,
          "gva_index": 72.38,
          "ghg_index": 151.07,
          "gva_value": 9169000000.0,
          "ghg_value": 19185050.1
        },
        {
          "year": 2023,
          "gva_index": 79.67,
          "ghg_index": 167.66,
          "gva_value": 10093000000.0,
          "ghg_value": 21292265.6
        },
        {
          "year": 2024,
          "gva_index": 78.65,
          "ghg_index": 170.75,
          "gva_value": 9963000000.0,
          "ghg_value": 21684261.3
        }
      ]
    },
    {
      "id": "i",
      "name": "Accommodation and food service activities",
      "short": "Hospitality",
      "highlight": false,
      "status": "absolute",
      "ghg_share_last_year": 0.002949,
      "series": [
        {
          "year": 2012,
          "gva_index": 100.0,
          "ghg_index": 100.0,
          "gva_value": 7489000000.0,
          "ghg_value": 271095.6
        },
        {
          "year": 2013,
          "gva_index": 108.65,
          "ghg_index": 102.65,
          "gva_value": 8137000000.0,
          "ghg_value": 278274.6
        },
        {
          "year": 2014,
          "gva_index": 114.98,
          "ghg_index": 101.6,
          "gva_value": 8611000000.0,
          "ghg_value": 275436.0
        },
        {
          "year": 2015,
          "gva_index": 121.58,
          "ghg_index": 106.38,
          "gva_value": 9105000000.0,
          "ghg_value": 288387.9
        },
        {
          "year": 2016,
          "gva_index": 129.04,
          "ghg_index": 92.85,
          "gva_value": 9664000000.0,
          "ghg_value": 251705.2
        },
        {
          "year": 2017,
          "gva_index": 136.19,
          "ghg_index": 87.96,
          "gva_value": 10199000000.0,
          "ghg_value": 238448.2
        },
        {
          "year": 2018,
          "gva_index": 149.17,
          "ghg_index": 79.63,
          "gva_value": 11171000000.0,
          "ghg_value": 215881.2
        },
        {
          "year": 2019,
          "gva_index": 152.04,
          "ghg_index": 86.28,
          "gva_value": 11386000000.0,
          "ghg_value": 233892.9
        },
        {
          "year": 2020,
          "gva_index": 75.55,
          "ghg_index": 77.06,
          "gva_value": 5658000000.0,
          "ghg_value": 208900.9
        },
        {
          "year": 2021,
          "gva_index": 66.16,
          "ghg_index": 69.64,
          "gva_value": 4955000000.0,
          "ghg_value": 188792.4
        },
        {
          "year": 2022,
          "gva_index": 106.77,
          "ghg_index": 58.33,
          "gva_value": 7996000000.0,
          "ghg_value": 158120.0
        },
        {
          "year": 2023,
          "gva_index": 112.32,
          "ghg_index": 63.1,
          "gva_value": 8412000000.0,
          "ghg_value": 171048.8
        },
        {
          "year": 2024,
          "gva_index": 116.06,
          "ghg_index": 66.66,
          "gva_value": 8692000000.0,
          "ghg_value": 180699.7
        }
      ]
    },
    {
      "id": "j",
      "name": "Information and communication",
      "short": "Information and communication",
      "highlight": false,
      "status": "absolute",
      "ghg_share_last_year": 0.001058,
      "series": [
        {
          "year": 2012,
          "gva_index": 100.0,
          "ghg_index": 100.0,
          "gva_value": 19269000000.0,
          "ghg_value": 71764.7
        },
        {
          "year": 2013,
          "gva_index": 110.95,
          "ghg_index": 118.53,
          "gva_value": 21379000000.0,
          "ghg_value": 85061.9
        },
        {
          "year": 2014,
          "gva_index": 125.45,
          "ghg_index": 121.51,
          "gva_value": 24172000000.0,
          "ghg_value": 87201.4
        },
        {
          "year": 2015,
          "gva_index": 145.72,
          "ghg_index": 133.01,
          "gva_value": 28078000000.0,
          "ghg_value": 95452.7
        },
        {
          "year": 2016,
          "gva_index": 159.1,
          "ghg_index": 153.66,
          "gva_value": 30657000000.0,
          "ghg_value": 110272.4
        },
        {
          "year": 2017,
          "gva_index": 203.96,
          "ghg_index": 129.77,
          "gva_value": 39301000000.0,
          "ghg_value": 93127.1
        },
        {
          "year": 2018,
          "gva_index": 253.32,
          "ghg_index": 142.67,
          "gva_value": 48813000000.0,
          "ghg_value": 102385.8
        },
        {
          "year": 2019,
          "gva_index": 304.11,
          "ghg_index": 186.21,
          "gva_value": 58598000000.0,
          "ghg_value": 133630.2
        },
        {
          "year": 2020,
          "gva_index": 358.74,
          "ghg_index": 203.12,
          "gva_value": 69125000000.0,
          "ghg_value": 145771.5
        },
        {
          "year": 2021,
          "gva_index": 447.31,
          "ghg_index": 222.2,
          "gva_value": 86192000000.0,
          "ghg_value": 159459.1
        },
        {
          "year": 2022,
          "gva_index": 481.27,
          "ghg_index": 147.44,
          "gva_value": 92736000000.0,
          "ghg_value": 105813.2
        },
        {
          "year": 2023,
          "gva_index": 540.63,
          "ghg_index": 85.72,
          "gva_value": 104174000000.0,
          "ghg_value": 61518.7
        },
        {
          "year": 2024,
          "gva_index": 585.82,
          "ghg_index": 90.36,
          "gva_value": 112881000000.0,
          "ghg_value": 64847.9
        }
      ]
    },
    {
      "id": "k",
      "name": "Financial and insurance activities",
      "short": "Finance and insurance",
      "highlight": false,
      "status": "none",
      "ghg_share_last_year": 0.000831,
      "series": [
        {
          "year": 2012,
          "gva_index": 100.0,
          "ghg_index": 100.0,
          "gva_value": 19292000000.0,
          "ghg_value": 35311.0
        },
        {
          "year": 2013,
          "gva_index": 91.84,
          "ghg_index": 95.1,
          "gva_value": 17718000000.0,
          "ghg_value": 33580.4
        },
        {
          "year": 2014,
          "gva_index": 94.3,
          "ghg_index": 68.75,
          "gva_value": 18193000000.0,
          "ghg_value": 24276.5
        },
        {
          "year": 2015,
          "gva_index": 95.73,
          "ghg_index": 87.25,
          "gva_value": 18468000000.0,
          "ghg_value": 30810.5
        },
        {
          "year": 2016,
          "gva_index": 79.69,
          "ghg_index": 85.04,
          "gva_value": 15373000000.0,
          "ghg_value": 30027.4
        },
        {
          "year": 2017,
          "gva_index": 82.38,
          "ghg_index": 72.24,
          "gva_value": 15893000000.0,
          "ghg_value": 25507.1
        },
        {
          "year": 2018,
          "gva_index": 87.74,
          "ghg_index": 100.49,
          "gva_value": 16927000000.0,
          "ghg_value": 35485.3
        },
        {
          "year": 2019,
          "gva_index": 85.7,
          "ghg_index": 118.82,
          "gva_value": 16534000000.0,
          "ghg_value": 41957.1
        },
        {
          "year": 2020,
          "gva_index": 82.87,
          "ghg_index": 167.79,
          "gva_value": 15988000000.0,
          "ghg_value": 59247.7
        },
        {
          "year": 2021,
          "gva_index": 107.95,
          "ghg_index": 144.48,
          "gva_value": 20825000000.0,
          "ghg_value": 51016.6
        },
        {
          "year": 2022,
          "gva_index": 93.81,
          "ghg_index": 156.72,
          "gva_value": 18097000000.0,
          "ghg_value": 55338.8
        },
        {
          "year": 2023,
          "gva_index": 104.03,
          "ghg_index": 137.61,
          "gva_value": 20070000000.0,
          "ghg_value": 48591.4
        },
        {
          "year": 2024,
          "gva_index": 121.59,
          "ghg_index": 144.13,
          "gva_value": 23457000000.0,
          "ghg_value": 50893.8
        }
      ]
    },
    {
      "id": "l",
      "name": "Real estate activities",
      "short": "Real estate",
      "highlight": false,
      "status": "none",
      "ghg_share_last_year": 0.000593,
      "series": [
        {
          "year": 2012,
          "gva_index": 100.0,
          "ghg_index": 100.0,
          "gva_value": 22383000000.0,
          "ghg_value": 19417.8
        },
        {
          "year": 2013,
          "gva_index": 100.79,
          "ghg_index": 143.52,
          "gva_value": 22560000000.0,
          "ghg_value": 27868.0
        },
        {
          "year": 2014,
          "gva_index": 103.61,
          "ghg_index": 146.45,
          "gva_value": 23192000000.0,
          "ghg_value": 28437.2
        },
        {
          "year": 2015,
          "gva_index": 104.45,
          "ghg_index": 216.83,
          "gva_value": 23378000000.0,
          "ghg_value": 42102.7
        },
        {
          "year": 2016,
          "gva_index": 103.04,
          "ghg_index": 252.68,
          "gva_value": 23063000000.0,
          "ghg_value": 49065.8
        },
        {
          "year": 2017,
          "gva_index": 106.19,
          "ghg_index": 130.47,
          "gva_value": 23768000000.0,
          "ghg_value": 25334.5
        },
        {
          "year": 2018,
          "gva_index": 107.73,
          "ghg_index": 207.81,
          "gva_value": 24113000000.0,
          "ghg_value": 40351.9
        },
        {
          "year": 2019,
          "gva_index": 110.24,
          "ghg_index": 128.84,
          "gva_value": 24674000000.0,
          "ghg_value": 25018.8
        },
        {
          "year": 2020,
          "gva_index": 109.48,
          "ghg_index": 109.51,
          "gva_value": 24506000000.0,
          "ghg_value": 21264.9
        },
        {
          "year": 2021,
          "gva_index": 122.97,
          "ghg_index": 132.45,
          "gva_value": 27525000000.0,
          "ghg_value": 25718.3
        },
        {
          "year": 2022,
          "gva_index": 128.41,
          "ghg_index": 178.07,
          "gva_value": 28743000000.0,
          "ghg_value": 34578.2
        },
        {
          "year": 2023,
          "gva_index": 129.53,
          "ghg_index": 179.33,
          "gva_value": 28993000000.0,
          "ghg_value": 34821.6
        },
        {
          "year": 2024,
          "gva_index": 137.31,
          "ghg_index": 187.12,
          "gva_value": 30734000000.0,
          "ghg_value": 36333.7
        }
      ]
    },
    {
      "id": "m",
      "name": "Professional, scientific and technical activities",
      "short": "Professional and technical",
      "highlight": false,
      "status": "relative",
      "ghg_share_last_year": 0.002917,
      "series": [
        {
          "year": 2012,
          "gva_index": 100.0,
          "ghg_index": 100.0,
          "gva_value": 9772000000.0,
          "ghg_value": 153130.3
        },
        {
          "year": 2013,
          "gva_index": 108.82,
          "ghg_index": 133.12,
          "gva_value": 10634000000.0,
          "ghg_value": 203854.7
        },
        {
          "year": 2014,
          "gva_index": 122.53,
          "ghg_index": 127.66,
          "gva_value": 11974000000.0,
          "ghg_value": 195480.0
        },
        {
          "year": 2015,
          "gva_index": 134.74,
          "ghg_index": 135.73,
          "gva_value": 13167000000.0,
          "ghg_value": 207848.4
        },
        {
          "year": 2016,
          "gva_index": 127.52,
          "ghg_index": 138.63,
          "gva_value": 12461000000.0,
          "ghg_value": 212288.6
        },
        {
          "year": 2017,
          "gva_index": 161.73,
          "ghg_index": 134.48,
          "gva_value": 15804000000.0,
          "ghg_value": 205930.6
        },
        {
          "year": 2018,
          "gva_index": 191.71,
          "ghg_index": 143.84,
          "gva_value": 18734000000.0,
          "ghg_value": 220270.1
        },
        {
          "year": 2019,
          "gva_index": 216.69,
          "ghg_index": 134.56,
          "gva_value": 21175000000.0,
          "ghg_value": 206054.5
        },
        {
          "year": 2020,
          "gva_index": 257.0,
          "ghg_index": 160.56,
          "gva_value": 25114000000.0,
          "ghg_value": 245870.9
        },
        {
          "year": 2021,
          "gva_index": 278.87,
          "ghg_index": 124.4,
          "gva_value": 27251000000.0,
          "ghg_value": 190490.3
        },
        {
          "year": 2022,
          "gva_index": 319.58,
          "ghg_index": 153.76,
          "gva_value": 31229000000.0,
          "ghg_value": 235449.8
        },
        {
          "year": 2023,
          "gva_index": 340.45,
          "ghg_index": 111.65,
          "gva_value": 33269000000.0,
          "ghg_value": 170969.0
        },
        {
          "year": 2024,
          "gva_index": 340.29,
          "ghg_index": 116.74,
          "gva_value": 33253000000.0,
          "ghg_value": 178763.6
        }
      ]
    },
    {
      "id": "n",
      "name": "Administrative and support service activities",
      "short": "Administrative and support",
      "highlight": false,
      "status": "relative",
      "ghg_share_last_year": 0.001947,
      "series": [
        {
          "year": 2012,
          "gva_index": 100.0,
          "ghg_index": 100.0,
          "gva_value": 14839000000.0,
          "ghg_value": 63079.2
        },
        {
          "year": 2013,
          "gva_index": 132.17,
          "ghg_index": 172.11,
          "gva_value": 19613000000.0,
          "ghg_value": 108565.7
        },
        {
          "year": 2014,
          "gva_index": 162.96,
          "ghg_index": 186.2,
          "gva_value": 24181000000.0,
          "ghg_value": 117452.5
        },
        {
          "year": 2015,
          "gva_index": 175.27,
          "ghg_index": 215.87,
          "gva_value": 26009000000.0,
          "ghg_value": 136168.2
        },
        {
          "year": 2016,
          "gva_index": 190.47,
          "ghg_index": 289.1,
          "gva_value": 28264000000.0,
          "ghg_value": 182359.9
        },
        {
          "year": 2017,
          "gva_index": 207.55,
          "ghg_index": 268.92,
          "gva_value": 30798000000.0,
          "ghg_value": 169630.1
        },
        {
          "year": 2018,
          "gva_index": 215.25,
          "ghg_index": 229.61,
          "gva_value": 31941000000.0,
          "ghg_value": 144837.1
        },
        {
          "year": 2019,
          "gva_index": 221.34,
          "ghg_index": 285.0,
          "gva_value": 32844000000.0,
          "ghg_value": 179775.8
        },
        {
          "year": 2020,
          "gva_index": 190.67,
          "ghg_index": 209.08,
          "gva_value": 28294000000.0,
          "ghg_value": 131886.6
        },
        {
          "year": 2021,
          "gva_index": 176.45,
          "ghg_index": 182.31,
          "gva_value": 26183000000.0,
          "ghg_value": 114999.8
        },
        {
          "year": 2022,
          "gva_index": 176.77,
          "ghg_index": 178.1,
          "gva_value": 26231000000.0,
          "ghg_value": 112344.5
        },
        {
          "year": 2023,
          "gva_index": 196.04,
          "ghg_index": 179.35,
          "gva_value": 29091000000.0,
          "ghg_value": 113135.2
        },
        {
          "year": 2024,
          "gva_index": 215.26,
          "ghg_index": 189.16,
          "gva_value": 31943000000.0,
          "ghg_value": 119318.2
        }
      ]
    },
    {
      "id": "o",
      "name": "Public administration and defence; compulsory social security",
      "short": "Public administration",
      "highlight": false,
      "status": "relative",
      "ghg_share_last_year": 0.008024,
      "series": [
        {
          "year": 2012,
          "gva_index": 100.0,
          "ghg_index": 100.0,
          "gva_value": 7800000000.0,
          "ghg_value": 423324.4
        },
        {
          "year": 2013,
          "gva_index": 99.09,
          "ghg_index": 95.04,
          "gva_value": 7729000000.0,
          "ghg_value": 402345.7
        },
        {
          "year": 2014,
          "gva_index": 102.09,
          "ghg_index": 93.4,
          "gva_value": 7963000000.0,
          "ghg_value": 395398.4
        },
        {
          "year": 2015,
          "gva_index": 105.0,
          "ghg_index": 89.99,
          "gva_value": 8190000000.0,
          "ghg_value": 380931.3
        },
        {
          "year": 2016,
          "gva_index": 105.81,
          "ghg_index": 95.7,
          "gva_value": 8253000000.0,
          "ghg_value": 405128.1
        },
        {
          "year": 2017,
          "gva_index": 112.33,
          "ghg_index": 98.32,
          "gva_value": 8762000000.0,
          "ghg_value": 416202.2
        },
        {
          "year": 2018,
          "gva_index": 120.36,
          "ghg_index": 105.14,
          "gva_value": 9388000000.0,
          "ghg_value": 445085.1
        },
        {
          "year": 2019,
          "gva_index": 130.79,
          "ghg_index": 122.05,
          "gva_value": 10202000000.0,
          "ghg_value": 516650.7
        },
        {
          "year": 2020,
          "gva_index": 138.44,
          "ghg_index": 116.5,
          "gva_value": 10798000000.0,
          "ghg_value": 493185.0
        },
        {
          "year": 2021,
          "gva_index": 152.06,
          "ghg_index": 114.43,
          "gva_value": 11861000000.0,
          "ghg_value": 484397.7
        },
        {
          "year": 2022,
          "gva_index": 159.12,
          "ghg_index": 115.28,
          "gva_value": 12411000000.0,
          "ghg_value": 488021.5
        },
        {
          "year": 2023,
          "gva_index": 166.19,
          "ghg_index": 110.23,
          "gva_value": 12963000000.0,
          "ghg_value": 466647.9
        },
        {
          "year": 2024,
          "gva_index": 174.67,
          "ghg_index": 116.15,
          "gva_value": 13624000000.0,
          "ghg_value": 491692.7
        }
      ]
    },
    {
      "id": "p",
      "name": "Education",
      "short": "Education",
      "highlight": false,
      "status": "none",
      "ghg_share_last_year": 0.004222,
      "series": [
        {
          "year": 2012,
          "gva_index": 100.0,
          "ghg_index": 100.0,
          "gva_value": 10577000000.0,
          "ghg_value": 127755.0
        },
        {
          "year": 2013,
          "gva_index": 101.02,
          "ghg_index": 172.27,
          "gva_value": 10685000000.0,
          "ghg_value": 220086.0
        },
        {
          "year": 2014,
          "gva_index": 102.94,
          "ghg_index": 162.5,
          "gva_value": 10888000000.0,
          "ghg_value": 207596.5
        },
        {
          "year": 2015,
          "gva_index": 105.12,
          "ghg_index": 170.49,
          "gva_value": 11119000000.0,
          "ghg_value": 217806.2
        },
        {
          "year": 2016,
          "gva_index": 107.47,
          "ghg_index": 175.85,
          "gva_value": 11367000000.0,
          "ghg_value": 224653.5
        },
        {
          "year": 2017,
          "gva_index": 109.27,
          "ghg_index": 176.18,
          "gva_value": 11557000000.0,
          "ghg_value": 225084.5
        },
        {
          "year": 2018,
          "gva_index": 110.85,
          "ghg_index": 193.72,
          "gva_value": 11725000000.0,
          "ghg_value": 247484.5
        },
        {
          "year": 2019,
          "gva_index": 112.84,
          "ghg_index": 181.91,
          "gva_value": 11935000000.0,
          "ghg_value": 232402.5
        },
        {
          "year": 2020,
          "gva_index": 107.21,
          "ghg_index": 161.76,
          "gva_value": 11340000000.0,
          "ghg_value": 206660.3
        },
        {
          "year": 2021,
          "gva_index": 110.13,
          "ghg_index": 189.25,
          "gva_value": 11648000000.0,
          "ghg_value": 241777.5
        },
        {
          "year": 2022,
          "gva_index": 113.65,
          "ghg_index": 198.87,
          "gva_value": 12021000000.0,
          "ghg_value": 254068.6
        },
        {
          "year": 2023,
          "gva_index": 115.04,
          "ghg_index": 188.47,
          "gva_value": 12168000000.0,
          "ghg_value": 240775.5
        },
        {
          "year": 2024,
          "gva_index": 119.43,
          "ghg_index": 202.5,
          "gva_value": 12632000000.0,
          "ghg_value": 258703.3
        }
      ]
    },
    {
      "id": "q",
      "name": "Human health and social work activities",
      "short": "Health and social work",
      "highlight": false,
      "status": "none",
      "ghg_share_last_year": 0.006398,
      "series": [
        {
          "year": 2012,
          "gva_index": 100.0,
          "ghg_index": 100.0,
          "gva_value": 17870000000.0,
          "ghg_value": 229616.0
        },
        {
          "year": 2013,
          "gva_index": 102.13,
          "ghg_index": 101.28,
          "gva_value": 18251000000.0,
          "ghg_value": 232552.6
        },
        {
          "year": 2014,
          "gva_index": 101.25,
          "ghg_index": 103.9,
          "gva_value": 18094000000.0,
          "ghg_value": 238571.1
        },
        {
          "year": 2015,
          "gva_index": 105.59,
          "ghg_index": 108.82,
          "gva_value": 18869000000.0,
          "ghg_value": 249867.5
        },
        {
          "year": 2016,
          "gva_index": 107.38,
          "ghg_index": 116.93,
          "gva_value": 19188000000.0,
          "ghg_value": 268481.3
        },
        {
          "year": 2017,
          "gva_index": 111.44,
          "ghg_index": 124.58,
          "gva_value": 19915000000.0,
          "ghg_value": 286058.8
        },
        {
          "year": 2018,
          "gva_index": 114.08,
          "ghg_index": 127.29,
          "gva_value": 20386000000.0,
          "ghg_value": 292288.6
        },
        {
          "year": 2019,
          "gva_index": 117.69,
          "ghg_index": 131.95,
          "gva_value": 21031000000.0,
          "ghg_value": 302971.8
        },
        {
          "year": 2020,
          "gva_index": 110.97,
          "ghg_index": 135.19,
          "gva_value": 19830000000.0,
          "ghg_value": 310407.6
        },
        {
          "year": 2021,
          "gva_index": 117.56,
          "ghg_index": 154.0,
          "gva_value": 21008000000.0,
          "ghg_value": 353599.6
        },
        {
          "year": 2022,
          "gva_index": 127.58,
          "ghg_index": 159.1,
          "gva_value": 22799000000.0,
          "ghg_value": 365325.2
        },
        {
          "year": 2023,
          "gva_index": 136.51,
          "ghg_index": 161.07,
          "gva_value": 24395000000.0,
          "ghg_value": 369843.7
        },
        {
          "year": 2024,
          "gva_index": 144.15,
          "ghg_index": 170.74,
          "gva_value": 25760000000.0,
          "ghg_value": 392040.5
        }
      ]
    },
    {
      "id": "r",
      "name": "Arts, entertainment and recreation",
      "short": "Arts and recreation",
      "highlight": false,
      "status": "relative",
      "ghg_share_last_year": 0.002363,
      "series": [
        {
          "year": 2012,
          "gva_index": 100.0,
          "ghg_index": 100.0,
          "gva_value": 2209000000.0,
          "ghg_value": 96651.4
        },
        {
          "year": 2013,
          "gva_index": 101.72,
          "ghg_index": 107.57,
          "gva_value": 2247000000.0,
          "ghg_value": 103967.8
        },
        {
          "year": 2014,
          "gva_index": 108.6,
          "ghg_index": 102.94,
          "gva_value": 2399000000.0,
          "ghg_value": 99490.4
        },
        {
          "year": 2015,
          "gva_index": 120.42,
          "ghg_index": 105.35,
          "gva_value": 2660000000.0,
          "ghg_value": 101823.3
        },
        {
          "year": 2016,
          "gva_index": 146.08,
          "ghg_index": 126.78,
          "gva_value": 3227000000.0,
          "ghg_value": 122531.2
        },
        {
          "year": 2017,
          "gva_index": 147.8,
          "ghg_index": 108.24,
          "gva_value": 3265000000.0,
          "ghg_value": 104614.9
        },
        {
          "year": 2018,
          "gva_index": 151.65,
          "ghg_index": 141.41,
          "gva_value": 3350000000.0,
          "ghg_value": 136679.5
        },
        {
          "year": 2019,
          "gva_index": 151.38,
          "ghg_index": 131.21,
          "gva_value": 3344000000.0,
          "ghg_value": 126819.6
        },
        {
          "year": 2020,
          "gva_index": 119.19,
          "ghg_index": 102.73,
          "gva_value": 2633000000.0,
          "ghg_value": 99293.4
        },
        {
          "year": 2021,
          "gva_index": 129.52,
          "ghg_index": 104.21,
          "gva_value": 2861000000.0,
          "ghg_value": 100720.9
        },
        {
          "year": 2022,
          "gva_index": 168.67,
          "ghg_index": 110.34,
          "gva_value": 3726000000.0,
          "ghg_value": 106644.9
        },
        {
          "year": 2023,
          "gva_index": 170.12,
          "ghg_index": 140.16,
          "gva_value": 3758000000.0,
          "ghg_value": 135463.4
        },
        {
          "year": 2024,
          "gva_index": 168.36,
          "ghg_index": 149.79,
          "gva_value": 3719000000.0,
          "ghg_value": 144776.0
        }
      ]
    },
    {
      "id": "s",
      "name": "Other service activities",
      "short": "Other services",
      "highlight": false,
      "status": "none",
      "ghg_share_last_year": 0.002363,
      "series": [
        {
          "year": 2012,
          "gva_index": 100.0,
          "ghg_index": 100.0,
          "gva_value": 1572000000.0,
          "ghg_value": 72836.4
        },
        {
          "year": 2013,
          "gva_index": 98.03,
          "ghg_index": 139.31,
          "gva_value": 1541000000.0,
          "ghg_value": 101471.4
        },
        {
          "year": 2014,
          "gva_index": 98.66,
          "ghg_index": 139.69,
          "gva_value": 1551000000.0,
          "ghg_value": 101742.6
        },
        {
          "year": 2015,
          "gva_index": 110.18,
          "ghg_index": 136.33,
          "gva_value": 1732000000.0,
          "ghg_value": 99298.9
        },
        {
          "year": 2016,
          "gva_index": 106.3,
          "ghg_index": 193.05,
          "gva_value": 1671000000.0,
          "ghg_value": 140609.0
        },
        {
          "year": 2017,
          "gva_index": 121.44,
          "ghg_index": 203.81,
          "gva_value": 1909000000.0,
          "ghg_value": 148444.9
        },
        {
          "year": 2018,
          "gva_index": 123.28,
          "ghg_index": 214.72,
          "gva_value": 1938000000.0,
          "ghg_value": 156397.3
        },
        {
          "year": 2019,
          "gva_index": 127.93,
          "ghg_index": 186.94,
          "gva_value": 2011000000.0,
          "ghg_value": 136160.9
        },
        {
          "year": 2020,
          "gva_index": 100.38,
          "ghg_index": 114.99,
          "gva_value": 1578000000.0,
          "ghg_value": 83756.2
        },
        {
          "year": 2021,
          "gva_index": 107.19,
          "ghg_index": 148.91,
          "gva_value": 1685000000.0,
          "ghg_value": 108462.0
        },
        {
          "year": 2022,
          "gva_index": 134.67,
          "ghg_index": 168.1,
          "gva_value": 2117000000.0,
          "ghg_value": 122437.9
        },
        {
          "year": 2023,
          "gva_index": 148.6,
          "ghg_index": 187.72,
          "gva_value": 2336000000.0,
          "ghg_value": 136727.9
        },
        {
          "year": 2024,
          "gva_index": 149.87,
          "ghg_index": 198.81,
          "gva_value": 2356000000.0,
          "ghg_value": 144807.2
        }
      ]
    }
  ]
};
