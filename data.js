var APP_DATA = {
  "scenes": [
    {
      "id": "0-parking",
      "name": "Parking",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.004550348396580972,
        "pitch": -0.04588662441074476,
        "fov": 1.346127145799102
      },
      "linkHotspots": [
        {
          "yaw": 0.6541804784683976,
          "pitch": 0.07518895177866014,
          "rotation": 0,
          "target": "1-terrace"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-terrace",
      "name": "Terrace",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.134566032232688,
          "pitch": 0.1487650466169388,
          "rotation": 0,
          "target": "0-parking"
        },
        {
          "yaw": -1.5068485781257355,
          "pitch": 0.2215698368815957,
          "rotation": 0,
          "target": "2-living-room"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-living-room",
      "name": "Living Room",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.420397418889948,
          "pitch": 0.37628378935436047,
          "rotation": 0,
          "target": "1-terrace"
        },
        {
          "yaw": 1.8122856055337158,
          "pitch": 0.3949822553277649,
          "rotation": 0,
          "target": "3-kitchen"
        },
        {
          "yaw": 2.354475420015759,
          "pitch": 0.08197547122764703,
          "rotation": 0,
          "target": "4-kitchen1"
        },
        {
          "yaw": 0.47237147636736765,
          "pitch": 0.09608606324965407,
          "rotation": 0,
          "target": "5-bed-room1"
        },
        {
          "yaw": 0.6880039892068304,
          "pitch": 0.24256689910499674,
          "rotation": 7.0685834705770345,
          "target": "8-stair-"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-kitchen",
      "name": "Kitchen",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.0725851684415737,
          "pitch": 0.2709063786184487,
          "rotation": 3.141592653589793,
          "target": "4-kitchen1"
        },
        {
          "yaw": 1.9553070459112565,
          "pitch": 0.36327452798908766,
          "rotation": 0,
          "target": "2-living-room"
        },
        {
          "yaw": 1.8754725394983431,
          "pitch": 0.16866903358113916,
          "rotation": 12.566370614359176,
          "target": "1-terrace"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-kitchen1",
      "name": "Kitchen1",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.011886081600550824,
          "pitch": 0.30899379134715943,
          "rotation": 0,
          "target": "3-kitchen"
        },
        {
          "yaw": -0.5742514433578183,
          "pitch": 0.11778750224650025,
          "rotation": 0,
          "target": "2-living-room"
        },
        {
          "yaw": -0.9368338895594288,
          "pitch": 0.08628839595121107,
          "rotation": 4.71238898038469,
          "target": "1-terrace"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-bed-room1",
      "name": "Bed Room1",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.6868835200466261,
          "pitch": 0.4974628033701549,
          "rotation": 0,
          "target": "6-walk-in-closet-room1"
        },
        {
          "yaw": 1.5602855969783755,
          "pitch": 0.13274919244852157,
          "rotation": 4.71238898038469,
          "target": "7-bath-room1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-walk-in-closet-room1",
      "name": "Walk in Closet Room1",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.4550325401093795,
          "pitch": 0.49228762725488906,
          "rotation": 0,
          "target": "5-bed-room1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-bath-room1",
      "name": "Bath Room1",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.6293551319241395,
          "pitch": 0.3903147695902085,
          "rotation": 4.71238898038469,
          "target": "6-walk-in-closet-room1"
        },
        {
          "yaw": -1.322356958201084,
          "pitch": 0.022077425017782204,
          "rotation": 0,
          "target": "5-bed-room1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-stair-",
      "name": "Stair ",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.23395683705835246,
          "pitch": 0.5705190803938152,
          "rotation": 1.5707963267948966,
          "target": "5-bed-room1"
        },
        {
          "yaw": 0.05566950608179688,
          "pitch": 0.48668235887182476,
          "rotation": 10.995574287564278,
          "target": "2-living-room"
        },
        {
          "yaw": 0.1042555126981064,
          "pitch": -0.18070845582052186,
          "rotation": 6.283185307179586,
          "target": "9-hall"
        },
        {
          "yaw": -0.3203334730325551,
          "pitch": -0.18705691741482156,
          "rotation": 10.995574287564278,
          "target": "10-sub-hall"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-hall",
      "name": "Hall",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.5072947924814475,
          "pitch": 0.19579045264740813,
          "rotation": 0,
          "target": "10-sub-hall"
        },
        {
          "yaw": -1.4942291469209543,
          "pitch": 0.47950155065380073,
          "rotation": 0,
          "target": "8-stair-"
        },
        {
          "yaw": -0.3871423723767471,
          "pitch": 0.08270519728175785,
          "rotation": 4.71238898038469,
          "target": "11-bed-room2"
        },
        {
          "yaw": 0.25729073417313586,
          "pitch": 0.8975930562566514,
          "rotation": 0,
          "target": "2-living-room"
        },
        {
          "yaw": 0.7215410105558178,
          "pitch": 0.7669543304416209,
          "rotation": 7.853981633974483,
          "target": "1-terrace"
        },
        {
          "yaw": -0.4099376881715777,
          "pitch": 0.7606025457589318,
          "rotation": 4.71238898038469,
          "target": "3-kitchen"
        },
        {
          "yaw": 2.077229665875212,
          "pitch": 0.15982479815324524,
          "rotation": 4.71238898038469,
          "target": "17-bed-room4"
        },
        {
          "yaw": -2.354573625053346,
          "pitch": 0.2218112249519173,
          "rotation": 1.5707963267948966,
          "target": "14-bed-room3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-sub-hall",
      "name": "Sub Hall",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.29809270282394,
          "pitch": 0.4246792863952269,
          "rotation": 1.5707963267948966,
          "target": "8-stair-"
        },
        {
          "yaw": 0.5051216076544733,
          "pitch": 0.07456355971973849,
          "rotation": 4.71238898038469,
          "target": "17-bed-room4"
        },
        {
          "yaw": 0.9715791141788088,
          "pitch": 0.08711390383178141,
          "rotation": 7.853981633974483,
          "target": "14-bed-room3"
        },
        {
          "yaw": -0.11685009852507555,
          "pitch": 1.0355764307571107,
          "rotation": 7.0685834705770345,
          "target": "2-living-room"
        },
        {
          "yaw": -0.20016447394936776,
          "pitch": 0.774725635118477,
          "rotation": 0,
          "target": "1-terrace"
        },
        {
          "yaw": -2.9061968040132484,
          "pitch": 0.19187693829144692,
          "rotation": 6.283185307179586,
          "target": "12-bed-room2-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "11-bed-room2",
      "name": "Bed Room2",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.4681171868167056,
          "pitch": 0.691799769062893,
          "rotation": 3.141592653589793,
          "target": "12-bed-room2-1"
        },
        {
          "yaw": -1.883997924420088,
          "pitch": 0.2370864820970695,
          "rotation": 4.71238898038469,
          "target": "13-walk-in-closet-room2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "12-bed-room2-1",
      "name": "Bed Room2-1",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.25067017701816496,
          "pitch": 0.4941150407370003,
          "rotation": 3.141592653589793,
          "target": "11-bed-room2"
        },
        {
          "yaw": 1.3707274854516402,
          "pitch": 0.45759600426869973,
          "rotation": 3.141592653589793,
          "target": "13-walk-in-closet-room2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "13-walk-in-closet-room2",
      "name": "Walk in Closet Room2",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.5152057246524997,
          "pitch": 0.550622127600171,
          "rotation": 3.141592653589793,
          "target": "12-bed-room2-1"
        },
        {
          "yaw": -0.33992529430640417,
          "pitch": 0.10311526668717264,
          "rotation": 1.5707963267948966,
          "target": "11-bed-room2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "14-bed-room3",
      "name": "Bed Room3",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.3339731154759829,
          "pitch": 0.44331796206233065,
          "rotation": 9.42477796076938,
          "target": "15-walk-in-closet-room3"
        },
        {
          "yaw": -1.7960612631429722,
          "pitch": 0.2043111039167016,
          "rotation": 0,
          "target": "9-hall"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "15-walk-in-closet-room3",
      "name": "Walk in Closet Room3",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.6391674831826215,
          "pitch": 0.39236213844591106,
          "rotation": 3.141592653589793,
          "target": "14-bed-room3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "16-walk-in-closet-room4",
      "name": "Walk in Closet Room4",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.2344736361846245,
          "pitch": 0.35433292059261134,
          "rotation": 0,
          "target": "17-bed-room4"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "17-bed-room4",
      "name": "Bed Room4",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.41523146432017377,
          "pitch": 0.39662102997564475,
          "rotation": 3.141592653589793,
          "target": "18-bed-room4-1"
        },
        {
          "yaw": 1.268319257495742,
          "pitch": 0.13753996074264663,
          "rotation": 1.5707963267948966,
          "target": "19-bath-room4"
        },
        {
          "yaw": 1.0382210214772698,
          "pitch": 0.3153399895838689,
          "rotation": 0,
          "target": "16-walk-in-closet-room4"
        },
        {
          "yaw": -1.6128454397423333,
          "pitch": 0.3382385953963247,
          "rotation": 3.141592653589793,
          "target": "0-parking"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "18-bed-room4-1",
      "name": "Bed Room4-1",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.7706631910319999,
          "pitch": 0.10973509423793715,
          "rotation": 0,
          "target": "19-bath-room4"
        },
        {
          "yaw": -0.8934766391829605,
          "pitch": 0.6133343720660154,
          "rotation": 4.71238898038469,
          "target": "16-walk-in-closet-room4"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "19-bath-room4",
      "name": "Bath Room4",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.9092777037338635,
          "pitch": 0.27165024200139065,
          "rotation": 4.71238898038469,
          "target": "19-bath-room4"
        },
        {
          "yaw": 1.3012936188199653,
          "pitch": 0.5407687843218021,
          "rotation": 4.71238898038469,
          "target": "1-terrace"
        },
        {
          "yaw": -2.8297308175681852,
          "pitch": 0.7154780290908267,
          "rotation": 3.141592653589793,
          "target": "20-bath-room4-1"
        },
        {
          "yaw": -0.6150829663857245,
          "pitch": 0.17179602711778585,
          "rotation": 12.566370614359176,
          "target": "16-walk-in-closet-room4"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "20-bath-room4-1",
      "name": "Bath Room4-1",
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
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.3906414816636055,
          "pitch": 0.5763527345537032,
          "rotation": 3.141592653589793,
          "target": "19-bath-room4"
        },
        {
          "yaw": -1.7685240064517949,
          "pitch": 0.19697809612105566,
          "rotation": 4.71238898038469,
          "target": "17-bed-room4"
        },
        {
          "yaw": -0.6225724782716107,
          "pitch": 0.36049693613577816,
          "rotation": 2.356194490192345,
          "target": "1-terrace"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Youtube 360",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
