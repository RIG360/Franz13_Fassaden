var APP_DATA = {
  "scenes": [
    {
      "id": "0-st_fassade_ost",
      "name": "ST_Fassade_Ost",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1632,
      "initialViewParameters": {
        "yaw": 3.1185166879864017,
        "pitch": 0.0021954665362144965,
        "fov": 1.4433875383117691
      },
      "linkHotspots": [
        {
          "yaw": 1.8315297431254836,
          "pitch": 0.007535899936474522,
          "rotation": 1.5707963267948966,
          "target": "1-st_zugang_lokal-links"
        },
        {
          "yaw": 3.0777232559697882,
          "pitch": 0.10220470379659652,
          "rotation": 0,
          "target": "2-st_durchgang"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-st_zugang_lokal-links",
      "name": "ST_Zugang_Lokal-links",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1632,
      "initialViewParameters": {
        "yaw": -3.043416081157048,
        "pitch": 0.020990154466410615,
        "fov": 1.4433875383117691
      },
      "linkHotspots": [
        {
          "yaw": -0.8545520731450722,
          "pitch": 0.029617235942883013,
          "rotation": 4.71238898038469,
          "target": "0-st_fassade_ost"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-st_durchgang",
      "name": "ST_Durchgang",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1632,
      "initialViewParameters": {
        "yaw": -2.909817212695433,
        "pitch": -0.002239886906183486,
        "fov": 1.4656979768477043
      },
      "linkHotspots": [
        {
          "yaw": -3.114845521280465,
          "pitch": 0.09744446309697707,
          "rotation": 0,
          "target": "3-st_hauszugang"
        },
        {
          "yaw": 0.008564248849054934,
          "pitch": 0.09416504818830695,
          "rotation": 0,
          "target": "0-st_fassade_ost"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-st_hauszugang",
      "name": "ST_Hauszugang",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1632,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.011102118570940789,
          "pitch": 0.20903340138516668,
          "rotation": 0,
          "target": "4-innenhof"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-innenhof",
      "name": "Innenhof",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1632,
      "initialViewParameters": {
        "yaw": -3.093759482056388,
        "pitch": 0.0016949532400012401,
        "fov": 1.4433875383117691
      },
      "linkHotspots": [
        {
          "yaw": 0.05388469008116914,
          "pitch": 0.13216608530836815,
          "rotation": 0,
          "target": "3-st_hauszugang"
        },
        {
          "yaw": -1.835024531235323,
          "pitch": -0.412916253458663,
          "rotation": 10.995574287564278,
          "target": "5-ht_feuermauer-nord"
        },
        {
          "yaw": 1.9893084493733166,
          "pitch": -0.25011238897872445,
          "rotation": 1.5707963267948966,
          "target": "6-ht_feuermauer-sd"
        },
        {
          "yaw": -3.093759482056388,
          "pitch": 0.0016949532400012401,
          "rotation": 0,
          "target": "7-ht_fassade_west_01"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-ht_feuermauer-nord",
      "name": "HT_Feuermauer-Nord",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1632,
      "initialViewParameters": {
        "yaw": -1.8932787828392268,
        "pitch": -0.00591327370280581,
        "fov": 1.4433875383117691
      },
      "linkHotspots": [
        {
          "yaw": 2.4308885302650776,
          "pitch": 0.480589064026832,
          "rotation": 0,
          "target": "4-innenhof"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-ht_feuermauer-sd",
      "name": "HT_Feuermauer-Süd",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1632,
      "initialViewParameters": {
        "yaw": -1.5336682180094652,
        "pitch": -0.07820735053707395,
        "fov": 1.4656979768477043
      },
      "linkHotspots": [
        {
          "yaw": 0.4574671270800188,
          "pitch": 0.378321400960143,
          "rotation": 0,
          "target": "4-innenhof"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-ht_fassade_west_01",
      "name": "HT_Fassade_West_01",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1632,
      "initialViewParameters": {
        "yaw": 2.93600514839083,
        "pitch": -0.012336480956303575,
        "fov": 1.4433875383117691
      },
      "linkHotspots": [
        {
          "yaw": -0.9705307173971924,
          "pitch": 0.7038475239307829,
          "rotation": 0.7853981633974483,
          "target": "4-innenhof"
        },
        {
          "yaw": -1.6376272877758726,
          "pitch": 0.09428951581351797,
          "rotation": 0,
          "target": "8-ht_fassade_west_02"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-ht_fassade_west_02",
      "name": "HT_Fassade_West_02",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1632,
      "initialViewParameters": {
        "yaw": -2.75117665472799,
        "pitch": -0.061135084891908775,
        "fov": 1.4433875383117691
      },
      "linkHotspots": [
        {
          "yaw": 2.0062927234658714,
          "pitch": 0.2603456659941905,
          "rotation": 0,
          "target": "7-ht_fassade_west_01"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Franz13_Fassaden_261127",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
