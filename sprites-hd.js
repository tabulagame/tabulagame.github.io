'use strict';

/*
  HD sprites for TABULA (second-generation character art).

  Bigger heads (20 px wide), 4-5 tone colour ramps and more poses than sprites.js.
  A thinker listed in HD_LOOKS is drawn from here; everyone else still uses sprites.js.

  Data lives between the JSON markers so tools can read it (tools/render_hd.py draws every pose to a zoomed PNG; tools/hdtool.py reformats this block).
  Each look has:
    colors  letter -> colour. '.' is transparent; '|' in rows is ignored (a ruler every 5-6 px).
    talk    colour overrides while the mouth is open
    blink   colour overrides while the eyes are shut
    parts   named grids
    poses   size [w, h], foot [x, y] (the point that stands on the floor), and layers
            [{ part, at: [x, y], mirror? }] painted in order.
*/

const HD_LOOKS = /*JSON*/{
  "_robe": {
    "parts": {
      "frontUpper": { "rows": [
        "......|...oTT|TTo...|......",
        "......|ooTTWW|WWTToo|......",
        "....oo|qqTTWW|WWTTRr|oo....",
        "...oqq|qRRTTW|WTTRRr|rro...",
        "..oqqq|RRRRTT|TTRRRR|rrro..",
        "..oqqR|RRRRRT|TRRRRR|Rrro..",
        ".oqqRR|oRRRRR|RRRRRo|RRrro.",
        ".oqqRR|oZZZZZ|ZZZZZo|RRrro.",
        ".oqRRR|ozzzzz|zzzzzo|RRRro.",
        "oqqRRR|RoRRRR|RRRRoR|RRRrro",
        "oqqqqq|qqqqqT|TqqqqR|RRRrro",
        "oqRRRR|RRRRTT|TTRRRR|RRRrro",
        "oqRRRR|RRRRtT|TtRRRR|RRrrro",
        "oqRRRR|RRRRRo|oRRRRR|Rrrrro",
        ".oqRRR|RRRRoy|voRRRR|rrrro.",
        ".oqqRR|RRRoyv|voRRRR|Rrro..",
        "..oqRR|RRrojJ|vorRRR|rro...",
        "...ooq|RRrojj|vorRRR|roo...",
        "....oq|RRrRoo|ooRrRR|ro....",
        "....oq|RRrRRR|RRRrRR|ro...."
      ] },
      "frontUpperGesture": { "rows": [
        "......|...oTT|TTo...|......",
        "......|ooTTWW|WWTToo|......",
        "....oo|qqTTWW|WWTTRr|oo....",
        "...oqq|qRRTTW|WTTRRr|rro...",
        "..oqqq|RRRRTT|TTRRRR|rrro..",
        "..oqqR|RRRRRT|TRRRRR|Rrro..",
        ".oqqRR|oRRRRR|RRRRRo|RRrro.",
        ".oqqRR|oZZZZZ|ZZZZZo|RRrro.",
        ".oqRRR|ozzzzz|zzzzzo|RRRro.",
        "oqqRRR|RoRRRR|RRRRoR|RRRrro",
        ".oqRRR|RRRRRo|TqqqqR|RRRrro",
        ".oqRRR|RRRRRo|TTRRRR|RRRrro",
        ".oqRRR|RRRRRo|TtRRRR|RRrrro",
        ".oqRRR|RRRRRR|oRRRRR|Rrrrro",
        ".oqRRR|RRRRoy|voRRRR|rrrro.",
        ".oqqRR|RRRoyv|voRRRR|Rrro..",
        "..oqRR|RRrojJ|vorRRR|rro...",
        "...ooq|RRrojj|vorRRR|roo...",
        "....oq|RRrRoo|ooRrRR|ro....",
        "....oq|RRrRRR|RRRrRR|ro...."
      ] },
      "hemStand": { "rows": [
        "...oqR|RRrRRR|RRRrRR|Rro...",
        "...ovv|vvvvvv|vvvvvv|vvo...",
        "...oWW|WWWWWW|WWWWWw|wwo...",
        "....oF|FFo...|...oFF|Fo....",
        "....oo|ooo...|...ooo|oo...."
      ] },
      "hemWalk": { "rows": [
        "..oqRR|RRrRRR|RRRrRR|Rro...",
        "..ovvv|vvvvvv|vvvvvv|vo....",
        "..oWWW|WWWWWW|WWWWww|o.....",
        "...ofF|FFo...|..ooo.|......",
        "...ooo|oo....|......|......"
      ] },
      "sideUpper": { "rows": [
        "......|....oT|To....|......",
        "......|..ooRT|WTo...|......",
        "......|.oqRRR|TWTo..|......",
        "......|oqRRRR|RTWo..|......",
        ".....o|qRRRRR|RRTo..|......",
        ".....o|qRRrRR|RRRRo.|......",
        ".....o|qRrqrR|RRRRo.|......",
        ".....o|qRrqqr|RRRRRo|......",
        ".....o|ZZrqqr|RRRRRR|o.....",
        ".....o|zzrqqq|rRRRTS|So....",
        ".....o|qRrqqq|rRRRTS|So....",
        ".....o|qRRrqq|qrRRRo|o.....",
        ".....o|qRRRrq|qqrrro|......",
        ".....o|qRRRRr|rrrro.|......",
        ".....o|qRRRRR|RrRo..|......",
        ".....o|qRRRRR|RrRo..|......",
        "....oq|RRRRRR|RrRo..|......",
        "....oq|RRRRRR|RrRRo.|......",
        "....oq|RRRRRR|RrRRo.|......",
        "...oqR|RRRRRR|RrRRRo|......"
      ] },
      "sideHemStand": { "rows": [
        "...oqR|RRRRRR|RrRRRo|......",
        "...ovv|vvvvvv|vvvvvo|......",
        "...oWW|WWWWWW|WWWWwo|......",
        ".....o|FFo...|oFFFFo|......",
        ".....o|oo....|oooooo|......"
      ] },
      "sideHemWalk": { "rows": [
        "...oqR|RRRRRR|RRrRRR|o.....",
        "..oqRR|RRRRRR|RRRrRR|Ro....",
        "..ovvv|vvvvvv|vvvvvv|vo....",
        "..ooFF|o.....|..oFFF|Fo....",
        "...ooo|......|..oooo|o....."
      ] },
      "sitSideLower": { "rows": [
        ".....o|qRRRrq|qqrrRR|RRRo..",
        ".....o|qRRRRR|RRRRRR|RRRRo.",
        ".....o|qRRRRR|RRRRRR|RRRRo.",
        ".....o|ovvvvv|vvvvvv|RRRRo.",
        "......|......|...oqR|RRRo..",
        "......|......|...oqR|RRRo..",
        "......|......|...oqR|RRRo..",
        "......|......|...ovv|vvvo..",
        "......|......|...oWW|WWwo..",
        "......|......|...oFF|FFFFo.",
        "......|......|...ooo|ooooo."
      ] },
      "armRaise": { "rows": [
        "...o...",
        "..oSo..",
        "..oSo..",
        ".oSSSo.",
        ".oSSSo.",
        ".oTTTo.",
        "oqRRRro",
        "oqRRRro",
        "oqRRRo.",
        "oqRRro.",
        "oqRRo..",
        "oqRro..",
        ".ooo..."
      ] }
    },
    "poses": {
      "frontStand": { "size": [24, 38], "foot": [12, 37], "layers": [
        {"part": "frontUpper", "at": [0, 13]},
        {"part": "hemStand", "at": [0, 33]},
        {"part": "headFront", "at": [2, 0]}
      ] },
      "frontWalkA": { "size": [24, 38], "foot": [12, 37], "layers": [
        {"part": "frontUpper", "at": [0, 13]},
        {"part": "hemWalk", "at": [0, 33]},
        {"part": "headFront", "at": [2, 0]}
      ] },
      "frontWalkB": { "size": [24, 38], "foot": [12, 37], "layers": [
        {"part": "frontUpper", "at": [0, 13]},
        {"part": "hemWalk", "at": [0, 33], "mirror": true},
        {"part": "headFront", "at": [2, 0]}
      ] },
      "sideStand": { "size": [24, 38], "foot": [12, 37], "layers": [
        {"part": "sideUpper", "at": [0, 13]},
        {"part": "sideHemStand", "at": [0, 33]},
        {"part": "headSide", "at": [2, 0]}
      ] },
      "sideWalk": { "size": [24, 38], "foot": [12, 37], "layers": [
        {"part": "sideUpper", "at": [0, 13]},
        {"part": "sideHemWalk", "at": [0, 33]},
        {"part": "headSide", "at": [2, 0]}
      ] },
      "sitFront": { "size": [24, 30], "foot": [12, 30], "layers": [
        {"part": "frontUpper", "at": [0, 13]},
        {"part": "headFront", "at": [2, 0]}
      ] },
      "sitFrontTalk": { "size": [24, 30], "foot": [12, 30], "layers": [
        {"part": "frontUpperGesture", "at": [0, 13]},
        {"part": "headFront", "at": [2, 0]},
        {"part": "armRaise", "at": [0, 11]}
      ] },
      "sitSide": { "size": [24, 36], "foot": [9, 34], "layers": [
        {"part": "sideUpper", "at": [0, 13], "rows": 12},
        {"part": "sitSideLower", "at": [0, 25]},
        {"part": "headSide", "at": [2, 0]}
      ] }
    }
  },
  "_coat": {
    "parts": {
      "coatFront": { "rows": [
        "......|...oTT|TTo...|......",
        "......|.ooTWW|WWToo.|......",
        "....oo|qRTWKK|KKWTRr|oo....",
        "...oqq|RRTTWK|KWTTRR|rro...",
        "..oqqR|RRRTTW|WTTRRR|Rrro..",
        "..oqRR|oRRRTT|TTRRRo|RRro..",
        "..oqRR|oqRRRT|TRRRro|RRro..",
        "..oqRR|oqRRRU|RRRRro|RRro..",
        "..oqRR|oqRRRR|RRRRro|RRro..",
        "..oqRR|oqRRRU|RRRRro|RRro..",
        "..oqRR|oqRRRR|RRRRro|Rrro..",
        "..oWWW|oqRRRU|RRRRro|WWWo..",
        "..oGSS|oqRRRR|RRRrro|SSso..",
        "..oSSs|oqRRRv|RRRrro|Ssso..",
        "...ooo|oqRRRv|RRrrro|ooo...",
        "......|ovvvvv|vvvvvo|......"
      ] },
      "coatFrontGesture": { "rows": [
        "......|...oTT|TTo...|......",
        "......|.ooTWW|WWToo.|......",
        "....oo|qRTWKK|KKWTRr|oo....",
        "...oqq|RRTTWK|KWTTRR|rro...",
        "......|RRRTTW|WTTRRR|Rrro..",
        "......|oRRRTT|TTRRRo|RRro..",
        "......|oqRRRT|TRRRro|RRro..",
        "......|oqRRRU|RRRRro|RRro..",
        "......|oqRRRR|RRRRro|RRro..",
        "......|oqRRRU|RRRRro|RRro..",
        "......|oqRRRR|RRRRro|Rrro..",
        "......|oqRRRU|RRRRro|WWWo..",
        "......|oqRRRR|RRRrro|SSso..",
        "......|oqRRRv|RRRrro|Ssso..",
        "......|oqRRRv|RRrrro|ooo...",
        "......|ovvvvv|vvvvvo|......"
      ] },
      "legsStand": { "rows": [
        "......|.oLLNo|oLLNo.|......",
        "......|.oLLNo|oLLNo.|......",
        "......|.oLLNo|oLLNo.|......",
        "......|.oLLNo|oLLNo.|......",
        "......|.oLLNo|oLLNo.|......",
        "......|.oLLNo|oLLNo.|......",
        "......|.oLLNo|oLLNo.|......",
        "......|ofFFFo|ofFFFo|......",
        "......|oooooo|oooooo|......"
      ] },
      "legsWalk": { "rows": [
        "......|.oLLNo|oLLNo.|......",
        "......|.oLLNo|oLLNo.|......",
        "......|.oLLNo|oLLNo.|......",
        "......|.oLLNo|oLLNo.|......",
        "......|.oLLNo|oLLNo.|......",
        "......|.oLLNo|ofFFFo|......",
        "......|.oLLNo|oooooo|......",
        "......|ofFFFo|......|......",
        "......|oooooo|......|......"
      ] },
      "sideCoat": { "rows": [
        "......|....oT|To....|......",
        "......|..ooRT|WKo...|......",
        "......|.oqRRR|TWKo..|......",
        "......|oqRRRR|RTWo..|......",
        ".....o|qRRrrR|RRRo..|......",
        ".....o|qRrqqr|RRRo..|......",
        ".....o|qRrqqr|RRRo..|......",
        ".....o|qRrqqr|RRRo..|......",
        ".....o|qRrqqr|RRUo..|......",
        ".....o|qRrqqr|RRRo..|......",
        ".....o|qRrWWr|RRUo..|......",
        ".....o|qRoGSo|RRRo..|......",
        ".....o|qRosso|RRRo..|......",
        "....oq|RRRooR|RRRo..|......",
        "...oqR|RRRRRR|RRro..|......",
        "...ovv|vvvvvv|vvvo..|......"
      ] },
      "sideLegsStand": { "rows": [
        "......|..oLLN|o.....|......",
        "......|..oLLN|o.....|......",
        "......|..oLLN|o.....|......",
        "......|..oLLN|o.....|......",
        "......|..oLLN|o.....|......",
        "......|..oLLN|o.....|......",
        "......|..oLLN|Fo....|......",
        "......|..ofFF|FFo...|......",
        "......|..oooo|ooo...|......"
      ] },
      "sideLegsWalk": { "rows": [
        "......|..oLLN|o.....|......",
        "......|.oLLNo|LNo...|......",
        "......|oLLNo.|oLNo..|......",
        ".....o|LLNo..|.oLNo.|......",
        ".....o|LNo...|..oLNo|......",
        "....oL|No....|..oLLN|o.....",
        "....oL|No....|..oLLN|Fo....",
        "...ofF|Fo....|..ofFF|FFo...",
        "...ooo|oo....|..oooo|ooo..."
      ] },
      "sitSideLower": { "rows": [
        ".....o|qRRRRR|LLLLLL|LNo...",
        ".....o|vvvvvv|NNNNNN|LNo...",
        "......|oooooo|ooooLL|LNo...",
        "......|......|...oLL|LNo...",
        "......|......|...oLL|LNo...",
        "......|......|...oLL|LNo...",
        "......|......|...oLL|NFFo..",
        "......|......|...ofF|FFFFo.",
        "......|......|...ooo|ooooo."
      ] },
      "armRaise": { "rows": [
        "...o...",
        "..oGo..",
        "..oSo..",
        ".oSSSo.",
        ".oSSso.",
        ".oWWWo.",
        "oqRRRro",
        "oqRRRro",
        "oqRRRo.",
        "oqRRro.",
        "oqRRo..",
        "oqRro..",
        ".ooo..."
      ] }
    },
    "poses": {
      "frontStand": { "size": [24, 38], "foot": [12, 37], "layers": [
        {"part": "coatFront", "at": [0, 13]},
        {"part": "legsStand", "at": [0, 29]},
        {"part": "collarFront", "at": [0, 0]},
        {"part": "headFront", "at": [2, 0]}
      ] },
      "frontWalkA": { "size": [24, 38], "foot": [12, 37], "layers": [
        {"part": "coatFront", "at": [0, 13]},
        {"part": "legsWalk", "at": [0, 29]},
        {"part": "collarFront", "at": [0, 0]},
        {"part": "headFront", "at": [2, 0]}
      ] },
      "frontWalkB": { "size": [24, 38], "foot": [12, 37], "layers": [
        {"part": "coatFront", "at": [0, 13]},
        {"part": "legsWalk", "at": [0, 29], "mirror": true},
        {"part": "collarFront", "at": [0, 0]},
        {"part": "headFront", "at": [2, 0]}
      ] },
      "sideStand": { "size": [24, 38], "foot": [12, 37], "layers": [
        {"part": "sideCoat", "at": [0, 13]},
        {"part": "sideLegsStand", "at": [0, 29]},
        {"part": "collarSide", "at": [0, 0]},
        {"part": "headSide", "at": [2, 0]}
      ] },
      "sideWalk": { "size": [24, 38], "foot": [12, 37], "layers": [
        {"part": "sideCoat", "at": [0, 13]},
        {"part": "sideLegsWalk", "at": [0, 29]},
        {"part": "collarSide", "at": [0, 0]},
        {"part": "headSide", "at": [2, 0]}
      ] },
      "sitFront": { "size": [24, 30], "foot": [12, 30], "layers": [
        {"part": "coatFront", "at": [0, 13]},
        {"part": "collarFront", "at": [0, 0]},
        {"part": "headFront", "at": [2, 0]}
      ] },
      "sitFrontTalk": { "size": [24, 30], "foot": [12, 30], "layers": [
        {"part": "coatFrontGesture", "at": [0, 13]},
        {"part": "collarFront", "at": [0, 0]},
        {"part": "headFront", "at": [2, 0]},
        {"part": "armRaise", "at": [0, 11]}
      ] },
      "sitSide": { "size": [24, 36], "foot": [9, 34], "layers": [
        {"part": "sideCoat", "at": [0, 13], "rows": 12},
        {"part": "sitSideLower", "at": [0, 25]},
        {"part": "collarSide", "at": [0, 0]},
        {"part": "headSide", "at": [2, 0]}
      ] }
    }
  },
  "_standin": {
    "parts": {
      "headFront": { "rows": [
        ".....|.oooo|oooo.|.....",
        "....o|okkHH|HHHHh|o....",
        "...ok|kHHHH|HHHHH|ho...",
        "..okH|HHHHH|HHHHH|hho..",
        "..oHH|HHHHH|HHHHh|hho..",
        ".okHH|SSGGS|SSSSH|hhho.",
        ".oHHS|SSSSS|SSSSS|Shho.",
        ".oHSh|hhSSS|SSShh|hSho.",
        "ooHSS|eESSS|SSSEe|SSHoo",
        "osSSS|ssSSS|sSSss|SSsso",
        "osSpS|SSSSS|sSSSS|Spsso",
        ".oSBS|SSSSS|SSSSS|SBSo.",
        ".oBBS|SSSMM|MMSSS|SBBo.",
        "..oBB|SSSmm|mmSSS|BBo..",
        "...oB|BSSSS|SSSSB|bo...",
        "....o|bBBBB|BBBBb|o....",
        ".....|ooooo|ooooo|....."
      ] },
      "headSide": { "rows": [
        ".....|.oooo|oooo.|.....",
        "....o|kkHHH|HHHHo|.....",
        "...ok|kHHHH|HHHHH|o....",
        "..okH|HHHHH|HHHHH|Ho...",
        "..oHH|HHHHH|HHHHH|hHo..",
        ".okHH|HHHHH|HSSSS|Hho..",
        ".oHHH|HHHHh|SSSSS|SSo..",
        ".oHHH|HHHhs|SSSSh|hSo..",
        ".oHHH|Hhsds|SSSSS|eESo.",
        ".oHHH|hsdds|SSSSS|sSSSo",
        ".ohHH|hssSS|SSSpS|SSsso",
        "..ohH|hSSSS|SSSSS|BSo..",
        "..ohB|BSSSS|SSSSS|MSo..",
        "...oB|BBSSS|SSSSB|mBo..",
        "....o|bBBBS|SSSBB|Bo...",
        ".....|obBBB|BBBBb|o....",
        ".....|.oooo|ooooo|....."
      ] }
    }
  },
  "confucius": {
    "colors": {
      "o": "#1a1420", "S": "#dca77a", "G": "#f0c89e", "s": "#b47e58", "d": "#8a5a40", "p": "#d98a70",
      "E": "#2a1a18", "M": "#7a3a30", "m": "#cfc8bc", "C": "#2a2428", "k": "#4a4048", "x": "#141014",
      "g": "#e8c060", "y": "#a07830", "H": "#5e5854", "h": "#8a847c", "B": "#cfc8bc", "b": "#9e968a",
      "l": "#f2eee6", "n": "#746d66", "R": "#7a3530", "r": "#5a2424", "q": "#9a4a3e", "v": "#3e1818",
      "T": "#efe3c2", "t": "#cdbb92", "W": "#e4dac4", "w": "#b8ac94", "Z": "#d4a24c", "z": "#9a7030",
      "J": "#6cb898", "j": "#3c7a62", "F": "#2a2024", "f": "#4a3a40"
    },
    "talk": {"M": "#2a1418", "m": "#5a2a26"},
    "blink": {"E": "#8a5a40"},
    "base": "_robe",
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        "..ooo|ookkC|CCxoo|ooo..",
        ".oggg|ggggg|gggyy|yyyo.",
        "..ooo|ookCC|CCxoo|ooo..",
        "..okk|kCCCC|CCCCx|xxo..",
        ".okkC|CCCCC|CCCCC|xxxo.",
        ".oxxx|xxxxx|xxxxx|xxxo.",
        ".oHhS|SGGGS|SSSSS|shHo.",
        "ooHll|llSSS|SSSll|llHoo",
        "osSSl|EESSS|SSSEE|lSsso",
        "osSGS|ssSSS|sSSss|SSsso",
        "osSpp|SSSSS|sSSSS|ppsso",
        ".oSSs|bBBll|llBBb|sSSo.",
        ".oBSb|BlBMM|MMBlB|bSBo.",
        "..oBl|BBlBm|mBBbB|bBo..",
        "...oB|lBBlB|BBbBB|bo...",
        "....o|lBBlB|BBbBb|o....",
        "....o|BlBlB|BBbBb|o....",
        ".....|oBBlB|BBbbo|.....",
        ".....|oBlBB|Bbbbo|.....",
        ".....|.oBlB|Bbbo.|.....",
        ".....|..olB|bbo..|.....",
        ".....|...oB|bo...|.....",
        ".....|....o|o....|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        "..ooo|ookkC|CCxoo|ooo..",
        ".oggg|ggggg|gggyy|yyyo.",
        "..ooo|ookCC|CCxoo|ooo..",
        "..okk|kCCCC|CCCCx|xxo..",
        ".okkC|CCCCC|CCCCC|xxxo.",
        ".oxxx|xxxxx|xxxxx|xxxxo",
        "..oHH|HhSSS|SSGGS|SSo..",
        "..oHH|HhSSS|SSSSS|llSo.",
        "..oHH|hsdsS|SSSSS|lEsSo",
        "..oHH|hsddS|SSSSS|ssSSo",
        "..oHh|hssSS|SSSpp|SSSso",
        "...oh|BBsSS|SSSSB|BBBo.",
        "...ob|BBBBb|SBBBB|BMlo.",
        "....o|bBBBB|BBBBB|Bmlo.",
        "....o|bBBlB|BBBBB|lBo..",
        ".....|obBlB|BBBBl|Bo...",
        ".....|obBBl|BBBlB|o....",
        ".....|.obBl|BBlBo|.....",
        ".....|..obB|lBBo.|.....",
        ".....|...ob|Blo..|.....",
        ".....|....o|Bo...|.....",
        ".....|.....|o....|....."
      ] }
    }
  },
  "hobbes": {
    "colors": {
      "o": "#1a1420", "S": "#e2b08c", "G": "#efc8a4", "s": "#c08a6a", "d": "#9a6a50", "p": "#d8907a",
      "E": "#2a1e1c", "M": "#8a4a3e", "m": "#e2b08c", "H": "#d9d4c7", "h": "#a39c8e", "j": "#f2eee5",
      "B": "#e4dfd4", "X": "#f2efe6", "x": "#c9c3b5", "R": "#27252f", "r": "#1a1922", "q": "#3b3848",
      "v": "#121118", "T": "#33303d", "t": "#27252f", "W": "#e6e1d4", "K": "#e6e1d4", "U": "#3b3848",
      "L": "#27252f", "N": "#1a1922", "F": "#2b1d16", "f": "#4a3428"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#9a6a50"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        "....o|ojjHh|hHHHo|o....",
        "...oj|jjHHh|hHHHH|ho...",
        "..ojj|HHSSG|GSSHH|hho..",
        ".ojjH|HSSGG|SSSSH|hhho.",
        ".ojHH|SSSSS|SSSSS|Hhho.",
        ".ojHS|hhhSS|SShhh|Shho.",
        "ojjHS|EESSS|SSSEE|Shhho",
        "ojjHS|ssSSS|sSSss|Shhho",
        "ojjHS|SSSSS|sSSSS|Shhho",
        "ojHjs|SSBBB|BBBSS|shHho",
        "ojHjs|sBSMM|MMSBs|shHho",
        "ojHjh|sSSmB|BmSSs|hhHho",
        "ojHjh|osSSS|SSSso|hhHho",
        "ojHjh|.osss|ssso.|hhHho",
        "ojHjh|..ooo|ooo..|hhHho",
        "ojHjh|.....|.....|hhHho",
        "ojHjh|.....|.....|hhHho",
        ".oHjh|.....|.....|hHho.",
        ".ojho|.....|.....|ohho.",
        "..oo.|.....|.....|.oo.."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|oojHH|HHHoo|.....",
        "....o|jjHHH|HHHHH|o....",
        "...oj|jHHHH|HHSSS|So...",
        "..ojj|HHHHH|hSSGG|SSo..",
        "..ojH|HHHHh|SSSSS|SSo..",
        ".ojjH|HHHhs|dsSSh|hho..",
        ".ojHH|jHHhs|ddSSS|ESSo.",
        ".ojHH|jHHhs|sSSSS|sSSo.",
        ".ojHH|jHHHh|SSSSS|SSSSo",
        ".ojHH|jHHHh|sSSSS|hBBo.",
        ".ojHH|jHHHh|ssSSS|Mho..",
        ".ojHH|jHHHh|ossSS|SmSo.",
        ".ojHH|jHHHh|.ossS|Bo...",
        ".ojHH|jHHHh|..ooo|So...",
        ".ojHH|jHHHh|.....|.....",
        ".ojHH|jHHHo|.....|.....",
        "..ojH|jHHo.|.....|.....",
        "..ojH|Hho..|.....|.....",
        "...oo|oo...|.....|....."
      ] },
      "collarFront": { "off": [0, 14], "rows": [
        "......|.oXXXX|XXXXo.|......",
        ".....o|XXXXXX|XXXXXx|o.....",
        "....oX|XXXXXX|XXXXXX|xo....",
        "....oX|XXXXXX|XXXXXx|xo....",
        ".....o|oooooo|oooooo|o....."
      ] },
      "collarSide": { "off": [0, 14], "rows": [
        "......|..oXXX|XXo...|......",
        "......|.oXXXX|XXXo..|......",
        "......|.oXXXX|XXxo..|......",
        "......|..oooo|ooo...|......"
      ] }
    }
  },
  "mill": {
    "colors": {
      "o": "#1a1420", "S": "#ebbd98", "G": "#f8dcc0", "s": "#c9967a", "d": "#a87458", "p": "#e0a088",
      "E": "#2a1e1c", "w": "#f3ece0", "M": "#9a5a4a", "m": "#ebbd98", "H": "#6e5848", "h": "#40312a",
      "j": "#8c7464", "R": "#1f2537", "r": "#151a27", "q": "#2f3752", "v": "#0f1320", "T": "#2b3249",
      "t": "#1f2537", "W": "#f2efe6", "K": "#141218", "U": "#4a5578", "L": "#2a2a34", "N": "#1c1c24",
      "F": "#141018", "f": "#2e2830"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#c9967a", "w": "#c9967a"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ooSGG|SSSoo|.....",
        "....o|SSGGS|SSSSS|o....",
        "...oS|SGGSS|SSSSS|so...",
        "..oSS|GGSSS|SSSSS|sso..",
        "..oSS|GSSSS|SSSSS|sso..",
        ".ojHS|SSSSS|SSSSS|sHho.",
        ".ojHS|hhhSS|SShhh|sHho.",
        "osHHS|wESSS|SSSEw|sHHso",
        "osHHS|ssSSS|sSSss|sHHso",
        "osHhS|SSSSS|sSSSS|shHso",
        ".ohSs|SSSSs|sSSSS|sSho.",
        "..oSs|SSSMM|MMSSS|sSo..",
        "...os|SSSmm|mmSSs|so...",
        "....o|sSSSS|SSSSs|o....",
        ".....|ooooo|ooooo|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ooSSG|GGSoo|.....",
        "....o|SSSSS|GGGSS|o....",
        "...oS|SSSSS|SGGSS|So...",
        "..oSS|SSSSS|SSSSS|SSSo.",
        "..ojS|SSSSS|SSSSS|SSo..",
        ".ojHH|SSSSS|SSSSS|hhSo.",
        ".ojHH|HsdsS|SSSSS|wESSo",
        ".ohHH|HsddS|SSSSS|ssSSo",
        "..ohH|hssSS|SSSSS|SSSSo",
        "..ohh|SSSSS|SSSSs|SSsso",
        "...oS|SSSSS|SSSSM|Moo..",
        "...os|SSSSS|SSSSS|mo...",
        "....o|sSSSS|SSSSS|So...",
        ".....|ossSS|SSSSs|o....",
        ".....|.oooo|ooooo|....."
      ] },
      "collarFront": { "off": [0, 15], "rows": [
        "......|..oWWo|oWWo..|......",
        "......|..oWWK|KWWo..|......",
        "......|...oKK|KKo...|......",
        "......|....oK|Ko....|......"
      ] },
      "collarSide": { "off": [0, 15], "rows": [
        "......|....oW|Wo....|......",
        "......|.....o|WKo...|......"
      ] }
    }
  },
  "kant": {
    "colors": {
      "o": "#1a1420", "S": "#eac4a6", "G": "#f8dcc6", "s": "#c99a7e", "d": "#a6765c", "p": "#e3a892",
      "E": "#34405c", "e": "#eeeee6", "M": "#9a5a50", "m": "#eac4a6", "b": "#9a8e80", "H": "#e9e5dd",
      "h": "#b9b3a8", "j": "#ffffff", "k": "#8f897f", "n": "#1a1418", "X": "#f6f3ec", "x": "#c9c3b5",
      "R": "#5a4a3e", "r": "#40342b", "q": "#76644f", "v": "#2a221c", "T": "#4a3c32", "t": "#382d25",
      "W": "#f2efe6", "K": "#f2efe6", "U": "#c8a860", "L": "#4a3c32", "N": "#2e261f", "F": "#1e1814",
      "f": "#3a302a"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#c99a7e", "e": "#c99a7e"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        "....o|ojjjH|HHHHo|o....",
        "...oj|jjHHH|HHHHH|ho...",
        "..ojj|HHHHH|HHHHH|hho..",
        "..ojH|HHSGG|GSSHH|Hho..",
        "..oHH|SSSGG|SSSSS|Hho..",
        ".oooo|SSSSS|SSSSs|oooo.",
        "ojjHo|SbbSS|SSbbs|ojHho",
        "oHHho|SeESS|SSEes|oHhho",
        "ohhko|SSSSS|sSSSs|okhho",
        ".oooo|pSSSS|sSSps|oooo.",
        "ojjHo|SSSSs|dSSSs|ojHho",
        "oHHho|SSsMM|MMsSs|oHhho",
        "ohhko|oSSSm|mSSso|okhho",
        ".ooo.|.osSS|SSso.|.ooo.",
        ".....|..ooo|ooo..|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        "....o|ojjHH|HHHoo|.....",
        "...oj|jHHHH|HHHHH|o....",
        "..ojH|HHHHH|HHHHH|Ho...",
        "..oHH|HHHHH|HHHHH|SSo..",
        ".ojHH|HHHHH|HHHHS|GSSSo",
        ".oHHH|Hoooo|HHhSS|SSSo.",
        ".oHHH|ojjHH|ohsSS|SbSo.",
        ".oHHH|oHkkh|osSSS|SeESo",
        ".ohHH|Hoooo|hsSSS|SSSSo",
        ".ohHH|ojjHH|osSSS|SSSso",
        "onnno|oHkkh|osSSS|SsSo.",
        ".onoH|Hoooo|hsSSS|MMo..",
        "..oHo|ohhho|sSSSS|Smo..",
        "..oho|.ooos|SSSSS|So...",
        "...o.|...os|sSSSo|.....",
        ".....|....o|oooo.|....."
      ] },
      "collarFront": { "off": [0, 15], "rows": [
        "......|..oXXX|XXXo..|......",
        "......|..oXxX|XxXo..|......",
        "......|...oXX|XXo...|......",
        "......|...oXx|xXo...|......",
        "......|....oX|Xo....|......",
        "......|.....o|o.....|......"
      ] },
      "collarSide": { "off": [0, 15], "rows": [
        "......|....oX|Xo....|......",
        "......|....oX|xXo...|......",
        "......|.....o|XXo...|......",
        "......|......|oo....|......"
      ] }
    }
  },
  "laozi": {
    "colors": {
      "o": "#1a1420", "S": "#e6b892", "G": "#f6d4b2", "s": "#c4926e", "d": "#9a6a4c", "p": "#e09a80",
      "E": "#2a1e1c", "M": "#8a4a3e", "m": "#e8e4dc", "H": "#eeeae2", "h": "#bdb6aa", "l": "#ffffff",
      "B": "#e8e4dc", "b": "#b0a89c", "n": "#8a8276", "R": "#5c7f6a", "q": "#78a088", "r": "#43604f",
      "v": "#2a3c32", "T": "#e8e0cc", "t": "#c4b898", "W": "#d8d0bc", "w": "#a89e88", "Z": "#b89a64",
      "z": "#86704a", "J": "#f0ece0", "j": "#1a1420", "y": "#86704a", "F": "#3a3028", "f": "#5a4a3c"
    },
    "base": "_robe",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#c4926e"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        "....o|oGGGS|SSSSo|o....",
        "...oG|GGGSS|SSSSS|so...",
        "..oSG|GGSSS|SSSSS|sso..",
        "..oSG|SSSSS|SSSSS|sso..",
        ".oSSS|ssssS|Sssss|Ssso.",
        ".oSSS|SSSSS|SSSSS|SSso.",
        ".olHS|SSSSS|SSSSS|SHho.",
        "olHHl|llSSS|SSSll|lHhho",
        "oHHlS|lEESS|SSEEl|SlHho",
        "oHHSS|SSSSS|sSSSS|SSHho",
        "oHHsS|pSSSS|sSSSp|SsHho",
        "oHHsB|BBBSS|ssSBB|BBsHo",
        ".oHBl|BBBMM|MMBBB|lBHo.",
        ".oHBB|lBBmm|mBBlB|BbHo.",
        "..oBB|BlBBB|BBlBB|bbo..",
        "..oBl|BBlBB|BlBBb|Bbo..",
        "...oB|lBBlB|BlBBb|bo...",
        "...oB|BlBBl|BBlbB|bo...",
        "....o|BBlBB|lBbBb|o....",
        "....o|lBBlB|BbBbo|.....",
        ".....|oBlBB|lbBo.|.....",
        ".....|.oBBl|Bbo..|.....",
        ".....|..olB|bo...|.....",
        ".....|...oo|o....|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ooGGG|SSSoo|.....",
        "....o|GGGSS|SSSSS|o....",
        "...oS|GGSSS|SSSSS|So...",
        "..oSS|SSSSS|SSSSS|SSo..",
        "..oSS|SSSSs|sssSS|SSo..",
        "..oHS|SSSSS|SSSSS|SSSo.",
        ".olHH|SsdsS|SSSSl|lSo..",
        ".oHHH|SsddS|SSSSS|llSo.",
        ".oHHH|hssSS|SSSSS|ESSo.",
        ".oHHH|hSSSS|SSSSS|SSSSo",
        ".oHHh|SSSSS|SSSSS|Sso..",
        ".oHHh|BSSSS|SSSBB|BBo..",
        "..oHh|BBSSS|SSBBB|MBo..",
        "..oHh|BBBSS|SBBBB|mBo..",
        "...oh|BBBBB|BBBBl|Bo...",
        "....o|bBBBl|BBBlB|Bo...",
        "....o|bBBlB|BBlBB|o....",
        ".....|obBlB|BBlBo|.....",
        ".....|obBBl|BBlBo|.....",
        ".....|.obBl|BBBo.|.....",
        ".....|..obB|lBo..|.....",
        ".....|...ob|Bo...|.....",
        ".....|....o|o....|....."
      ] }
    }
  },
  "machiavelli": {
    "colors": {
      "o": "#1a1420", "S": "#dca882", "G": "#ecc29c", "s": "#b88462", "d": "#94644a", "p": "#d48c74",
      "E": "#1e1614", "w": "#f0ebe2", "M": "#8a4038", "m": "#dca882", "b": "#2a1e1a", "H": "#2e2420",
      "h": "#1a1412", "j": "#4a3a32", "R": "#7a2430", "r": "#58182a", "q": "#9a3640", "v": "#3a0e18",
      "T": "#5a1a24", "t": "#44121c", "W": "#f2efe6", "K": "#f2efe6", "U": "#c8a050", "L": "#2a1a1e",
      "N": "#1a1014", "F": "#1a1214", "f": "#3a2a2c"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#b88462", "w": "#b88462"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        "....o|ojjHH|HHHHo|o....",
        "...oj|jHHHH|HHHHH|ho...",
        "..ojH|HHHSS|GGSHH|Hho..",
        "..oHH|SSSGG|SSSSS|Hho..",
        "..oHS|SSSGS|SSSSS|Sho..",
        ".ojHS|SSSSS|SSSbb|Shho.",
        ".ojHS|bbbSS|SSSSS|Shho.",
        "osjHS|wESSS|SSSEw|Shhso",
        "osSHS|SSSSS|sSSSS|SHSso",
        ".oSsS|SSSSS|sSSSS|SsSo.",
        "..oSs|SSSSs|dSSSS|sSo..",
        "..oSs|SSSSS|SSMsS|sSo..",
        "...os|SSSMM|MSSSs|so...",
        "....o|sSSSm|mSSSs|o....",
        ".....|ooooo|ooooo|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|oojHH|HHHoo|.....",
        "....o|jjHHH|HHHHH|o....",
        "...oj|HHHHH|HHHSS|So...",
        "..ojH|HHHHH|HSSSG|Go...",
        "..oHH|HHHHh|SSSSS|SSo..",
        "..oHH|HHHhS|SSSSS|bbSo.",
        "..oHH|Hhsds|SSSSS|SwESo",
        "..ohH|hssdd|SSSSS|SSSSo",
        "..ohh|sSsss|SSSSS|SSSSo",
        "...os|SSSSS|SSSSS|SSsso",
        "...os|SSSSS|SSSSS|Soo..",
        "....o|sSSSS|SSSSS|MSo..",
        "....o|sSSSS|SSSSS|mo...",
        ".....|ossSS|SSSSo|o....",
        ".....|.oooo|ooooo|....."
      ] }
    }
  },
  "plato": {
    "colors": {
      "o": "#1a1420", "S": "#e0b08a", "G": "#f0c8a2", "s": "#bc8a68", "d": "#966a4c", "p": "#d8907a",
      "E": "#2a1e1c", "M": "#8a4a3e", "m": "#a49a8e", "n": "#5e554b", "H": "#b4aa9c", "h": "#857a6c",
      "l": "#d6cec2", "B": "#b4aa9c", "b": "#857a6c", "k": "#4a6aa8", "x": "#2e4674", "R": "#8a4a62",
      "q": "#a8667e", "r": "#683448", "v": "#40202e", "T": "#f0ebe0", "t": "#c8c0b0", "W": "#f0ebe0",
      "w": "#c8c0b0", "Z": "#d4a24c", "z": "#9a7030", "J": "#8a4a62", "j": "#683448", "y": "#683448",
      "F": "#7a5a3a", "f": "#9a7a56"
    },
    "base": "_robe",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#bc8a68"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        "....o|olHlH|HlHHo|o....",
        "...ol|HlHhH|lHhHh|ho...",
        "..olH|hHlHH|HhHlH|hho..",
        "..okk|kkkkk|kkkkk|kxo..",
        ".olHH|SSGGG|SSSSS|hHho.",
        ".oHhS|SSGGS|SSSSS|ShHo.",
        ".ohHS|nnnSS|SSnnn|SHho.",
        "olHhS|EESSS|SSSEE|Shhho",
        "oHhHS|ssSSS|sSSss|SHhho",
        "ohHhS|SSSSS|sSSSS|ShHho",
        ".ohBS|SSSSs|dSSSS|SBho.",
        ".oBBb|BBBSS|SSBBB|bBBo.",
        ".oBlB|bBBMM|MMBBb|BlBo.",
        ".oBBl|BbBmm|mBbBl|BBBo.",
        "..oBb|lBBlB|BlBBl|bBo..",
        "..oBl|BbBBl|BBbBl|Bbo..",
        "...ob|BlBbB|BlBbB|bo...",
        "....o|bBlBB|lBBlb|o....",
        ".....|obBbl|BbBbo|.....",
        ".....|.oobB|bBoo.|.....",
        ".....|...oo|oo...|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|oolHl|HlHoo|.....",
        "....o|lHhHl|HhHlH|o....",
        "...ol|HhHlH|hHlHh|Ho...",
        "..okk|kkkkk|kkkkk|kko..",
        "..olH|hHlHh|SSSGG|SSo..",
        ".ohHl|HhHlS|SSSSS|SSo..",
        ".olHh|lHhsd|sSSSS|nnSSo",
        ".ohHl|HhHsd|dSSSS|SESSo",
        ".olHh|lHhss|SSSSS|SSSso",
        "..ohH|lHhSS|SSSSS|SSsso",
        "..ohl|BBSSS|SSSSS|SBo..",
        "...ob|BBBSS|SSBBB|BBo..",
        "...oB|lBBBB|BBBBM|Bo...",
        "...oB|BbBlB|BlBBm|Bo...",
        "....o|BlBbB|lBbBB|o....",
        "....o|bBlBb|BlBBo|.....",
        ".....|obBlB|bBlo.|.....",
        ".....|.obBb|BBo..|.....",
        ".....|..obB|bo...|.....",
        ".....|...oo|o....|....."
      ] },
      "frontUpper": { "rows": [
        "......|...oTT|TTo...|......",
        "......|ooTTWW|WWTToo|......",
        "....oo|qqTTWW|WWTTRr|oo....",
        "...oqq|qRRTTW|WTTRRr|rro...",
        "..oqqq|RRRRTT|TTRRRR|rrro..",
        "..oqqR|RRRRRT|TRRRRR|Rrro..",
        ".oqqRR|oRRRRR|RRRRRo|RRrro.",
        ".oqqRR|oZZZZZ|ZZZZZo|RRrro.",
        ".oqRRR|ozzzzz|zzzzzo|RRRro.",
        "oqqRRR|RoRRRR|RRRRoR|RRRrro",
        "oqqqqq|qqqqqT|TqqqqR|RRRrro",
        "oqRRRR|RRRRTT|TTRRRR|RRRrro",
        "oqRRRR|RRRRtT|TtRRRR|RRrrro",
        "oqRRRR|RRRRRR|RRRRRR|Rrrrro",
        ".oqRRR|RRRRRR|RRRRRR|rrrro.",
        ".oqqRR|RRRRRR|RRRRRR|Rrro..",
        "..oqRR|RRrRRR|RRrRRR|rro...",
        "...ooq|RRrRRR|RRrRRR|roo...",
        "....oq|RRrRRR|RRRrRR|ro....",
        "....oq|RRrRRR|RRRrRR|ro...."
      ] },
      "frontUpperGesture": { "rows": [
        "......|...oTT|TTo...|......",
        "......|ooTTWW|WWTToo|......",
        "....oo|qqTTWW|WWTTRr|oo....",
        "...oqq|qRRTTW|WTTRRr|rro...",
        "..oqqq|RRRRTT|TTRRRR|rrro..",
        "..oqqR|RRRRRT|TRRRRR|Rrro..",
        ".oqqRR|oRRRRR|RRRRRo|RRrro.",
        ".oqqRR|oZZZZZ|ZZZZZo|RRrro.",
        ".oqRRR|ozzzzz|zzzzzo|RRRro.",
        "oqqRRR|RoRRRR|RRRRoR|RRRrro",
        ".oqRRR|RRRRRo|TqqqqR|RRRrro",
        ".oqRRR|RRRRRo|TTRRRR|RRRrro",
        ".oqRRR|RRRRRo|TtRRRR|RRrrro",
        ".oqRRR|RRRRRR|RRRRRR|Rrrrro",
        ".oqRRR|RRRRRR|RRRRRR|rrrro.",
        ".oqqRR|RRRRRR|RRRRRR|Rrro..",
        "..oqRR|RRrRRR|RRrRRR|rro...",
        "...ooq|RRrRRR|RRrRRR|roo...",
        "....oq|RRrRRR|RRRrRR|ro....",
        "....oq|RRrRRR|RRRrRR|ro...."
      ] }
    }
  },
  "mozi": {
    "colors": {
      "o": "#1a1420", "S": "#c99266", "G": "#dcaa80", "s": "#a87450", "d": "#80563a", "p": "#c47a60",
      "E": "#1e1614", "M": "#9a5a4a", "m": "#2a2426", "H": "#2a2426", "h": "#15121a", "l": "#4a4048",
      "B": "#2a2426", "b": "#15121a", "k": "#8a6a44", "x": "#5e4630", "R": "#7a6a52", "q": "#94846a",
      "r": "#5c4e3c", "v": "#3a3026", "T": "#5c4e3c", "t": "#4a3e30", "W": "#a89a80", "w": "#7a6e5a",
      "Z": "#c4ae7a", "z": "#8a7650", "J": "#7a6a52", "j": "#5c4e3c", "y": "#5c4e3c", "F": "#c4a86a",
      "f": "#8e7848"
    },
    "base": "_robe",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#a87450"},
    "parts": {
      "headFront": { "rows": [
        ".....|...oo|oo...|.....",
        ".....|..okk|kxo..|.....",
        ".....|.ookx|xxoo.|.....",
        "...oo|lHoHH|HoHHo|o....",
        "..olH|HHHHH|HHHHH|ho...",
        "..olH|HHHHH|HHHHH|hho..",
        ".olHH|HHSGG|GSHHH|Hhho.",
        ".olHS|SSSGG|SSSSS|SHho.",
        ".oHHS|HHHSS|SSHHH|SHho.",
        "osSHS|EESSS|SSSEE|SHsso",
        "osSSS|ssSSS|sSSss|SSsso",
        ".osSS|SSSSs|dSSSS|SSso.",
        "..oSB|SSSSS|SSSSS|BSo..",
        "..oSB|BBBBB|BBBBB|BSo..",
        "...oB|BBSSM|MSSBB|Bo...",
        "...oB|BBBSm|mSBBB|bo...",
        "....o|BBBBB|BBBBb|o....",
        ".....|obBBB|BBbbo|.....",
        ".....|.oobb|bboo.|.....",
        ".....|...oo|oo...|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|.....|.....",
        ".....|.okkx|o....|.....",
        ".....|ookxx|oo...|.....",
        "....o|lHoHH|HHoo.|.....",
        "...ol|HHHHH|HHHHH|o....",
        "..olH|HHHHH|HHHHH|Ho...",
        "..oHH|HHHHH|HHHSS|GSo..",
        "..oHH|HHHHh|SSSSS|SSo..",
        "..oHH|HHHhS|SSSSS|HHSo.",
        "..ohH|Hhsds|SSSSS|SESo.",
        "..ohH|hssdd|SSSSS|SSSSo",
        "...oh|BsSss|SSSSS|SSso.",
        "...oB|BSSSS|SSSSS|BSo..",
        "....o|BBSSS|SSSBB|BBo..",
        "....o|BBBSS|SBBBB|MBo..",
        "....o|BBBBB|BBBBB|mBo..",
        ".....|obBBB|BBBBB|Bo...",
        ".....|.obBB|BBBbo|.....",
        ".....|..oob|bboo.|.....",
        ".....|....o|ooo..|....."
      ] },
      "frontUpper": { "rows": [
        "......|...oTT|TTo...|......",
        "......|ooTTWW|WWTToo|......",
        "....oo|qqTTWW|WWTTRr|oo....",
        "...oqq|qRRTTW|WTTRRr|rro...",
        "..oqqq|RRRRTT|TTRRRR|rrro..",
        "..oqqR|RRRRRT|TRRRRR|Rrro..",
        ".oqqRR|oRRRRR|RRRRRo|RRrro.",
        ".oqqRR|oZZZZZ|ZZZZZo|RRrro.",
        ".oqRRR|ozzzzz|zzzzzo|RRRro.",
        "oqqRRR|RoRRRR|RRRRoR|RRRrro",
        "oqqqqq|qqqqqT|TqqqqR|RRRrro",
        "oqRRRR|RRRRTT|TTRRRR|RRRrro",
        "oqRRRR|RRRRtT|TtRRRR|RRrrro",
        "oqRRRR|RRRRRR|RRRRRR|Rrrrro",
        ".oqRRR|RRRRRR|RRRRRR|rrrro.",
        ".oqqRR|RRRRRR|RRRRRR|Rrro..",
        "..oqRR|RRrRRR|RRrRRR|rro...",
        "...ooq|RRrRRR|RRrRRR|roo...",
        "....oq|RRrRRR|RRRrRR|ro....",
        "....oq|RRrRRR|RRRrRR|ro...."
      ] },
      "frontUpperGesture": { "rows": [
        "......|...oTT|TTo...|......",
        "......|ooTTWW|WWTToo|......",
        "....oo|qqTTWW|WWTTRr|oo....",
        "...oqq|qRRTTW|WTTRRr|rro...",
        "..oqqq|RRRRTT|TTRRRR|rrro..",
        "..oqqR|RRRRRT|TRRRRR|Rrro..",
        ".oqqRR|oRRRRR|RRRRRo|RRrro.",
        ".oqqRR|oZZZZZ|ZZZZZo|RRrro.",
        ".oqRRR|ozzzzz|zzzzzo|RRRro.",
        "oqqRRR|RoRRRR|RRRRoR|RRRrro",
        ".oqRRR|RRRRRo|TqqqqR|RRRrro",
        ".oqRRR|RRRRRo|TTRRRR|RRRrro",
        ".oqRRR|RRRRRo|TtRRRR|RRrrro",
        ".oqRRR|RRRRRR|RRRRRR|Rrrrro",
        ".oqRRR|RRRRRR|RRRRRR|rrrro.",
        ".oqqRR|RRRRRR|RRRRRR|Rrro..",
        "..oqRR|RRrRRR|RRrRRR|rro...",
        "...ooq|RRrRRR|RRrRRR|roo...",
        "....oq|RRrRRR|RRRrRR|ro....",
        "....oq|RRrRRR|RRRrRR|ro...."
      ] }
    }
  },
  "aristotle": {
    "colors": {
      "o": "#1a1420", "S": "#dcae88", "G": "#ecc6a0", "s": "#b88866", "d": "#946448", "p": "#d4907a",
      "E": "#2a1e1c", "M": "#8a4a3e", "m": "#6a5040", "n": "#33251c", "H": "#6a5040", "h": "#4a3628",
      "l": "#8a6c58", "B": "#6a5040", "b": "#4a3628", "R": "#3a5a8a", "q": "#5a7aaa", "r": "#2a4268",
      "v": "#1a2a44", "T": "#b08a5c", "t": "#86663e", "W": "#c8a878", "w": "#9a7a54", "Z": "#d4a24c",
      "z": "#9a7030", "J": "#3a5a8a", "j": "#2a4268", "y": "#2a4268", "F": "#6a4a30", "f": "#8a6a48"
    },
    "base": "_robe",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#b88866"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        "....o|olHlH|HlHho|o....",
        "...ol|HlHhH|lHhHh|ho...",
        "..olH|hHlHH|HhHlH|hho..",
        "..ohH|lHSGG|GSHlh|Hho..",
        ".olHH|SSSGG|SSSSS|hHho.",
        ".ohHS|SSSSS|SSSSS|ShHo.",
        ".olHS|nnnSS|SSnnn|SHho.",
        "osSHS|EESSS|SSSEE|SHsso",
        "osSSS|ssSSS|sSSss|SSsso",
        ".osSS|SSSSS|sSSSS|SSso.",
        ".oBSS|SSSSs|dSSSS|SSBo.",
        ".oBBS|BBBSS|SSBBB|SBBo.",
        "..oBB|BBBMM|MMBBB|BBo..",
        "..oBB|lBBmm|mBBlB|bBo..",
        "...oB|BBlBB|BBlBb|bo...",
        "....o|bBBBl|BBBbb|o....",
        ".....|oobBB|bbboo|.....",
        ".....|...oo|oo...|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|oolHl|HHHoo|.....",
        "....o|lHhHl|HhHHH|o....",
        "...ol|HhHlH|hHlHS|So...",
        "..olH|hHlHh|HSSGG|GSo..",
        "..ohH|lHhHl|SSSSS|So...",
        ".olHh|lHhHS|SSSSS|SSo..",
        ".ohHl|Hhsds|SSSSS|nnSo.",
        ".olHh|Hhsdd|SSSSS|SESSo",
        "..ohH|lhssS|SSSSS|SSSSo",
        "..olh|BSSSS|SSSSS|SSsso",
        "...oB|BBSSS|SSSSS|SBo..",
        "...oB|BBBSS|SSBBB|BMo..",
        "....o|BBBBB|BBBBB|mBo..",
        "....o|bBBlB|BBlBB|Bo...",
        ".....|obBBB|lBBbo|.....",
        ".....|.oobB|BBoo.|.....",
        ".....|...oo|ooo..|....."
      ] },
      "frontUpper": { "rows": [
        "......|...oTT|TTo...|......",
        "......|ooTTWW|WWTToo|......",
        "....oo|qqTTWW|WWTTRr|oo....",
        "...oqq|qRRTTW|WTTRRr|rro...",
        "..oqqq|RRRRTT|TTRRRR|rrro..",
        "..oqqR|RRRRRT|TRRRRR|Rrro..",
        ".oqqRR|oRRRRR|RRRRRo|RRrro.",
        ".oqqRR|oZZZZZ|ZZZZZo|RRrro.",
        ".oqRRR|ozzzzz|zzzzzo|RRRro.",
        "oqqRRR|RoRRRR|RRRRoR|RRRrro",
        "oqqqqq|qqqqqT|TqqqqR|RRRrro",
        "oqRRRR|RRRRTT|TTRRRR|RRRrro",
        "oqRRRR|RRRRtT|TtRRRR|RRrrro",
        "oqRRRR|RRRRRR|RRRRRR|Rrrrro",
        ".oqRRR|RRRRRR|RRRRRR|rrrro.",
        ".oqqRR|RRRRRR|RRRRRR|Rrro..",
        "..oqRR|RRrRRR|RRrRRR|rro...",
        "...ooq|RRrRRR|RRrRRR|roo...",
        "....oq|RRrRRR|RRRrRR|ro....",
        "....oq|RRrRRR|RRRrRR|ro...."
      ] },
      "frontUpperGesture": { "rows": [
        "......|...oTT|TTo...|......",
        "......|ooTTWW|WWTToo|......",
        "....oo|qqTTWW|WWTTRr|oo....",
        "...oqq|qRRTTW|WTTRRr|rro...",
        "..oqqq|RRRRTT|TTRRRR|rrro..",
        "..oqqR|RRRRRT|TRRRRR|Rrro..",
        ".oqqRR|oRRRRR|RRRRRo|RRrro.",
        ".oqqRR|oZZZZZ|ZZZZZo|RRrro.",
        ".oqRRR|ozzzzz|zzzzzo|RRRro.",
        "oqqRRR|RoRRRR|RRRRoR|RRRrro",
        ".oqRRR|RRRRRo|TqqqqR|RRRrro",
        ".oqRRR|RRRRRo|TTRRRR|RRRrro",
        ".oqRRR|RRRRRo|TtRRRR|RRrrro",
        ".oqRRR|RRRRRR|RRRRRR|Rrrrro",
        ".oqRRR|RRRRRR|RRRRRR|rrrro.",
        ".oqqRR|RRRRRR|RRRRRR|Rrro..",
        "..oqRR|RRrRRR|RRrRRR|rro...",
        "...ooq|RRrRRR|RRrRRR|roo...",
        "....oq|RRrRRR|RRRrRR|ro....",
        "....oq|RRrRRR|RRRrRR|ro...."
      ] }
    }
  },
  "hanfei": {
    "colors": {
      "o": "#1a1420", "S": "#dcac84", "G": "#ecc49e", "s": "#b8865f", "d": "#946245", "p": "#d08a72",
      "E": "#1e1614", "M": "#7a3a30", "m": "#dcac84", "b": "#1e1a1d", "H": "#2a2428", "h": "#16121a",
      "C": "#26232c", "k": "#4a4656", "x": "#121016", "R": "#2e3440", "q": "#46505e", "r": "#20252e",
      "v": "#14181e", "T": "#8a3030", "t": "#5a2020", "W": "#c8c0b0", "w": "#9a9284", "Z": "#9aa0aa",
      "z": "#6a707a", "J": "#c89a4a", "j": "#8a6a2a", "y": "#8a6a2a", "F": "#14181e", "f": "#2e3440"
    },
    "base": "_robe",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#b8865f"},
    "parts": {
      "headFront": { "rows": [
        ".....|.oooo|oooo.|.....",
        ".....|.oCkk|kCxo.|.....",
        ".....|.okCC|CCxo.|.....",
        ".....|.okCC|CCxo.|.....",
        ".....|.okCC|CCxo.|.....",
        "....o|oxxxx|xxxxo|o....",
        "...oH|HHHHH|HHHHH|ho...",
        "..oHH|HSSGG|GSSHH|Hho..",
        ".oHHS|bbSSS|SSSbb|SHho.",
        ".oHSS|SbbSS|SSbbS|SHho.",
        ".oSHS|SEESS|SSEES|SHSo.",
        ".osSS|ssSSS|sSSss|SSso.",
        "..osS|SSSSs|dSSSS|Sso..",
        "..oSS|SHHHS|SHHHS|SSo..",
        "...oS|HSSMM|MMSSH|So...",
        "....o|sSSSm|mSSSs|o....",
        ".....|ooooo|ooooo|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooooo|.....",
        ".....|..oCk|kkCxo|.....",
        ".....|..okC|CCCxo|.....",
        ".....|..okC|CCCxo|.....",
        ".....|..okC|CCCxo|.....",
        "....o|ooxxx|xxxxo|o....",
        "...oH|HHHHH|HHHHH|Ho...",
        "..oHH|HHHHH|HSSGG|SSo..",
        "..oHH|HHHhS|SSSSS|bbSo.",
        "..ohH|Hhsds|SSSSS|SbSo.",
        "..ohH|hssdd|SSSSS|SESo.",
        "...oh|sSsss|SSSSS|SSSSo",
        "...os|SSSSS|SSSSS|SSso.",
        "...os|SSSSS|SSSSS|SHo..",
        "....o|sSSSS|SSSSS|Mo...",
        ".....|ossSS|SSSSo|o....",
        ".....|.oooo|ooooo|....."
      ] }
    }
  },
  "mencius": {
    "colors": {
      "o": "#1a1420", "S": "#e2b48c", "G": "#f2cca6", "s": "#c08a66", "d": "#9a6a4a", "p": "#dc9478",
      "E": "#2a1e1c", "M": "#8a4a3e", "m": "#a8a298", "H": "#8f887f", "h": "#6a645c", "l": "#b0aaa2",
      "B": "#a8a298", "b": "#7a746a", "C": "#3a2a24", "k": "#5a463c", "x": "#241814", "g": "#f0ead8",
      "R": "#9a6e30", "q": "#b88a46", "r": "#7a5422", "v": "#4a3214", "T": "#f0e6cc", "t": "#cdbb92",
      "W": "#e8dcc0", "w": "#b8a888", "Z": "#5a3a1c", "z": "#3a2410", "J": "#6cb898", "j": "#3c7a62",
      "y": "#5a3a1c", "F": "#2a2024", "f": "#4a3a40"
    },
    "base": "_robe",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#c08a66"},
    "parts": {
      "headFront": { "rows": [
        ".....|...oo|oo...|.....",
        ".....|..okk|Cxo..|.....",
        "...og|gggkC|Cxggg|o....",
        ".....|..okC|Cxo..|.....",
        ".....|ooHHH|HHHoo|.....",
        "...oo|lHHHH|HHHHH|oo...",
        "..olH|HHHHH|HHHHH|hho..",
        ".olHH|HSSGG|GSSHH|Hhho.",
        ".olHS|SSSGG|SSSSS|SHho.",
        ".oHHS|hhhSS|SShhh|SHho.",
        "osSHS|EESSS|SSSEE|SHsso",
        "osSSS|ssSSS|sSSss|SSsso",
        ".osSp|SSSSs|dSSSS|pSso.",
        "..oSS|BBBSS|SSBBB|SSo..",
        "..oSB|BBSMM|MMSBB|BSo..",
        "...oB|BSSmm|mmSSB|Bo...",
        "...oB|BBBBB|BBBBb|bo...",
        "....o|BlBBB|BBBbb|o....",
        ".....|oBBlB|BBbo.|.....",
        ".....|.oBBB|Bbo..|.....",
        ".....|..oBB|bo...|.....",
        ".....|...oo|o....|....."
      ] },
      "headSide": { "rows": [
        ".....|....o|ooo..|.....",
        ".....|...ok|kCxo.|.....",
        ".....|.ogkk|CCxgg|o....",
        ".....|...ok|CCxo.|.....",
        ".....|.ooHH|HHHoo|.....",
        "...oo|lHHHH|HHHHH|o....",
        "..olH|HHHHH|HHHHS|So...",
        "..oHH|HHHHH|HSSGG|Go...",
        ".olHH|HHHHh|SSSSS|SSo..",
        ".oHHH|HHHhS|SSSSS|hhSSo",
        ".oHHH|HHhsd|sSSSS|SESSo",
        ".ohHH|HHhsd|dSSSS|ssSSo",
        "..ohH|Hhsss|SSSSp|SSsso",
        "..ohh|BSSSS|SSSSB|BBo..",
        "...oB|BBSSS|SSBBB|MBo..",
        "...oB|BBBSS|SBBBB|mBo..",
        "....o|BBBBB|BBBBB|Bo...",
        "....o|bBBlB|BBBBo|.....",
        ".....|obBBB|lBBo.|.....",
        ".....|.obBB|Bbo..|.....",
        ".....|..obB|bo...|.....",
        ".....|...oo|o....|....."
      ] }
    }
  },
  "locke": {
    "colors": {
      "o": "#1a1420", "S": "#e6bc9c", "G": "#f4d4ba", "s": "#c4967a", "d": "#a0725a", "p": "#dca08a",
      "E": "#2a1e1c", "M": "#8a4a42", "m": "#e6bc9c", "H": "#7a6250", "h": "#56443a", "j": "#9a826c",
      "X": "#f4f1ea", "x": "#c9c3b5", "R": "#3e3e34", "q": "#56564a", "r": "#2c2c24", "v": "#1a1a14",
      "T": "#34342c", "t": "#26261e", "W": "#f2efe6", "K": "#f2efe6", "U": "#8a8a70", "L": "#2c2c24",
      "N": "#1c1c16", "F": "#1e1814", "f": "#3a302a"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#c4967a"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        "....o|ojjHH|hHHHo|o....",
        "...oj|jHHHh|HHHHH|ho...",
        "..ojj|HHHHh|hHHHH|hho..",
        ".ojjH|HHSSG|GSSHH|hhho.",
        ".ojHH|SSSGG|SSSSS|Hhho.",
        ".ojHS|hhSSS|SSShh|Shho.",
        "ojjHS|ddSSS|SSSdd|Shhho",
        "ojjHS|EESSS|SSSEE|Shhho",
        "ojjHS|ssSSS|sSSss|Shhho",
        "ojHjS|SSSSS|sSSSS|ShHho",
        "ojHjs|SSSSs|dSSSS|shHho",
        "ojHjh|sSSSS|SSSSs|hhHho",
        "ojHjh|osSMM|MMSso|hhHho",
        "ojHjh|.osSm|mSso.|hhHho",
        "ojHjh|..ooo|ooo..|hhHho",
        "ojHjh|.....|.....|hhHho",
        "ojHjh|.....|.....|hhHho",
        ".oHjh|.....|.....|hHho.",
        ".ojho|.....|.....|ohho.",
        "..oo.|.....|.....|.oo.."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|oojHH|HHHoo|.....",
        "....o|jjHHH|HHHHH|o....",
        "...oj|jHHHH|HHSSS|So...",
        "..ojj|HHHHH|hSSGG|SSSo.",
        "..ojH|HHHHh|SSSSS|SSo..",
        ".ojjH|HHHhs|dsSSS|ddo..",
        ".ojHH|jHHhs|ddSSS|SESSo",
        ".ojHH|jHHhs|sSSSS|ssSo.",
        ".ojHH|jHHHh|SSSSS|SSSSo",
        ".ojHH|jHHHh|sSSSS|SSsso",
        ".ojHH|jHHHh|sSSSS|SMo..",
        ".ojHH|jHHHh|ssSSS|Smo..",
        ".ojHH|jHHHh|ossSS|So...",
        ".ojHH|jHHHh|.ooss|so...",
        ".ojHH|jHHHh|...oo|.....",
        ".ojHH|jHHHo|.....|.....",
        "..ojH|jHHo.|.....|.....",
        "..ojH|Hho..|.....|.....",
        "...oo|oo...|.....|....."
      ] },
      "collarFront": { "off": [0, 14], "rows": [
        "......|..oXXX|XXXo..|......",
        "......|...oXX|XXo...|......",
        "......|...oXx|xXo...|......",
        "......|...oXx|xXo...|......",
        "......|....oo|oo....|......"
      ] },
      "collarSide": { "off": [0, 14], "rows": [
        "......|....oX|Xo....|......",
        "......|.....o|Xxo...|......",
        "......|.....o|Xxo...|......",
        "......|......|oo....|......"
      ] }
    }
  },
  "bentham": {
    "colors": {
      "o": "#1a1420", "S": "#ecbe9c", "G": "#f8d8bc", "s": "#c8967a", "d": "#a4705a", "p": "#e8968a",
      "E": "#2a1e1c", "M": "#9a4a44", "m": "#ecbe9c", "H": "#ece8e0", "h": "#bcb6ac", "j": "#ffffff",
      "C": "#d8c08a", "k": "#f0dcaa", "x": "#a88e5a", "n": "#3a2a20", "R": "#6a5236", "q": "#866a4a",
      "r": "#4e3c26", "v": "#2e2416", "T": "#5a442c", "t": "#44331f", "W": "#f2efe6", "K": "#f2efe6",
      "U": "#c8a860", "L": "#3a3028", "N": "#2a221c", "F": "#1e1814", "f": "#3a302a"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#c8967a"},
    "parts": {
      "headFront": { "rows": [
        ".....|.oooo|oooo.|.....",
        "....o|okkkk|CCCxo|o....",
        "....o|kkCCC|CCCCx|o....",
        "...on|nnnnn|nnnnn|no...",
        ".oooo|kkCCC|CCCCx|oooo.",
        "okkkC|CCCCC|CCCCC|CCxxo",
        ".oooo|ooooo|ooooo|oooo.",
        ".ojHH|SSSGG|SSSSS|Hhho.",
        ".ojHS|SSSSS|SSSSS|Shho.",
        "ojjHS|hhSSS|SSShh|Shhho",
        "ojjHS|EESSS|SSSEE|Shhho",
        "ojjSp|psSSS|sSSsp|pShho",
        "ojHjS|SSSSs|dSSSS|ShHho",
        "ojHjS|SsMMM|MMMsS|ShHho",
        "ojHjs|SSSSm|mSSSs|shHho",
        "ojHjh|sSSSS|SSSSs|hhHho",
        "ojHjh|.osss|ssso.|hhHho",
        "ojHjh|..ooo|ooo..|hhHho",
        ".oHjh|.....|.....|hHho.",
        ".ojho|.....|.....|ohho.",
        "..oo.|.....|.....|.oo.."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|.okkk|CCxo.|.....",
        ".....|.okCC|CCxo.|.....",
        ".....|.onnn|nnno.|.....",
        "..ooo|okCCC|CCxoo|oo...",
        ".okkk|CCCCC|CCCCC|xxxo.",
        "..ooo|ooooo|ooooo|ooo..",
        "..ojH|HHHHH|hSSSS|SSo..",
        ".ojjH|HHHHh|SSSSS|SSo..",
        ".ojHH|jHHhs|dsSSS|hhSo.",
        ".ojHH|jHHhs|ddSSS|SESSo",
        ".ojHH|jHHhs|sSSSS|psSSo",
        ".ojHH|jHHHh|SSSSS|SSsso",
        ".ojHH|jHHHh|sSSSS|SMSo.",
        ".ojHH|jHHHh|sSSSS|Smo..",
        ".ojHH|jHHHh|ssSSS|So...",
        ".ojHH|jHHHh|ossss|o....",
        ".ojHH|jHHHo|.oooS|o....",
        "..ojH|jHHo.|.....|.....",
        "..ojH|Hho..|.....|.....",
        "...oo|oo...|.....|....."
      ] }
    }
  },
  "burke": {
    "colors": {
      "o": "#1a1420", "S": "#e8bea0", "G": "#f6d8c0", "s": "#c69a7e", "d": "#a2745c", "p": "#e0a08c",
      "E": "#2a1e1c", "e": "#d8e8ee", "M": "#9a5a50", "m": "#e8bea0", "b": "#8a8070", "g": "#c8a050",
      "H": "#d4cfc6", "h": "#a8a298", "j": "#efebe4", "k": "#8a847a", "n": "#1a1418", "R": "#4e3e5e",
      "q": "#665478", "r": "#382c46", "v": "#221a2c", "T": "#3e3050", "t": "#2e2440", "W": "#f2efe6",
      "K": "#f2efe6", "U": "#b8a060", "L": "#2e2440", "N": "#1e1828", "F": "#1e1814", "f": "#3a302a"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#c69a7e", "e": "#c69a7e"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        "....o|ojjHH|HHHHo|o....",
        "...oj|jHHHH|HHHHH|ho...",
        "..ojH|HHSSG|GSSHH|hho..",
        "..oHH|SSSGG|SSSSS|Hho..",
        "..oHS|SSSGS|SSSSS|Sho..",
        ".oooo|SbbSS|SSbbs|oooo.",
        "ojjHo|SggSS|SSggs|ojHho",
        "oHHho|geEgg|ggEeg|oHhho",
        "ohhko|SggSS|SSggs|okhho",
        ".oooo|SSSSS|sSSSs|oooo.",
        "..oHs|pSSSs|dSSps|sho..",
        "..oSs|SSsMM|MMsSs|sSo..",
        "...os|SSSSm|mSSSs|so...",
        "....o|sSSSS|SSSSs|o....",
        ".....|ooooo|ooooo|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        "....o|ojjHH|HHHoo|.....",
        "...oj|jHHHH|HHHHH|o....",
        "..ojH|HHHHH|HHHSS|So...",
        "..oHH|HHHHH|HSSGG|GSo..",
        ".ojHH|HHHHH|SSSSS|SSo..",
        ".oHHH|Hoooo|hSSSS|bbSo.",
        ".oHHH|ojjHH|ogggg|ggSo.",
        ".ohHH|oHkkh|osSSS|geESo",
        ".ohHH|Hoooo|hsSSS|ggSSo",
        "..ohH|HHHHh|sSSSS|SSsso",
        "..onn|ohHhs|SSSSS|SSo..",
        "..ono|.ohss|SSSSS|MSo..",
        "...o.|..osS|SSSSS|mo...",
        ".....|..oss|SSSSo|o....",
        ".....|...oo|ooooo|....."
      ] }
    }
  },
  "wollstonecraft": {
    "colors": {
      "o": "#1a1420", "S": "#efc8aa", "G": "#fadcc4", "s": "#cc9e84", "d": "#a8785e", "p": "#ec9e94",
      "E": "#2a1e1c", "M": "#b8585a", "m": "#efc8aa", "b": "#56341f", "H": "#7a4e36", "h": "#56341f",
      "l": "#9a6a4a", "R": "#6e3c4e", "q": "#8a5468", "r": "#522a3a", "v": "#341a26", "T": "#f4efe4",
      "t": "#d0c8b8", "W": "#ece4d4", "w": "#bcb2a0", "Z": "#3a2230", "z": "#24141e", "J": "#f4ece0",
      "j": "#a06070", "y": "#3a2230", "F": "#3a2230", "f": "#5a3a48"
    },
    "base": "_robe",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#cc9e84"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        "...oo|lHlHH|HlHHo|o....",
        "..olH|lHHlH|HHlHh|ho...",
        ".olHl|HHlHH|lHHlH|hho..",
        ".oHlH|HlHHS|SHHlH|hHho.",
        "olHHl|HSSGG|SSSlH|hhHho",
        "oHlHS|SSSGG|SSSSS|lhHho",
        "olHHS|SbbSS|SSbbS|HhHho",
        "oHlHS|SEESS|SSEES|lhHho",
        "olHHS|SSSSS|sSSSS|HhHho",
        "oHlHp|pSSSS|sSSpp|lhHho",
        "olHHS|SSSSs|dSSSS|HhHho",
        "oHlHS|SSSMM|MMSSS|lhHho",
        "olHHo|sSSSm|mSSSs|oHhho",
        "oHlHl|osSSS|SSSso|lHhho",
        "olHHl|Hoooo|ooooH|lHhho",
        ".oHlH|o....|....o|Hhho.",
        "..olH|o....|....o|hho..",
        "...oo|.....|.....|oo..."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        "....o|olHlH|HlHoo|.....",
        "...ol|HlHHl|HHlHH|o....",
        "..olH|lHHlH|HlHHS|So...",
        ".olHl|HHlHH|lHSSG|GSo..",
        ".oHlH|lHHlH|HSSSS|SSo..",
        "olHHl|HlHHl|SSSSS|SSo..",
        "oHlHH|lHHlh|SSSSS|bSSo.",
        "olHlH|HlHHh|SSSSS|SESSo",
        "oHHlH|lHlhs|SSSSS|SSSSo",
        "olHHl|HHlhs|SSSSS|pSsso",
        "oHlHH|lHlhs|SSSSS|SSo..",
        "olHlH|HlHhs|SSSSS|MSo..",
        "oHHlH|lHHho|sSSSS|mo...",
        "olHlH|HlHHo|ossSS|So...",
        ".oHlH|lHHo.|..ooo|o....",
        "..olH|Hlho.|.....|.....",
        "...oo|ooo..|.....|....."
      ] }
    }
  },
  "thoreau": {
    "colors": {
      "o": "#1a1420", "S": "#e0b090", "G": "#f0caa8", "s": "#bc8a6a", "d": "#98664c", "p": "#d8927a",
      "E": "#2a1e1c", "w": "#f0ebe2", "M": "#8a4a3e", "m": "#e0b090", "b": "#3a2a1e", "H": "#5a4030",
      "h": "#3a2a1e", "j": "#8a6a50", "B": "#6a4c38", "R": "#4a5638", "q": "#626e4c", "r": "#363f28",
      "v": "#20261a", "T": "#3e4830", "t": "#2e3622", "W": "#ece6d6", "K": "#2a2420", "U": "#8a8a6a",
      "L": "#4a4030", "N": "#342c20", "F": "#2e2218", "f": "#4a3828"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#bc8a6a", "w": "#bc8a6a"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        "....o|ojjHH|HhHHo|o....",
        "...oj|jHHHH|hHHHH|ho...",
        "..ojH|HHHHh|SHHHH|Hho..",
        "..oHH|HSSSG|GSSHH|Hho..",
        ".ojHS|SSSGG|SSSSS|Hhho.",
        ".oHHS|bbbSS|SSbbb|SHho.",
        "osSHS|wESSS|SSSEw|SHsso",
        "osSSS|ssSSS|sSSss|SSsso",
        ".osSS|SSSSs|dSSSS|SSso.",
        ".oBSS|SSSSs|dSSSS|SSBo.",
        ".oBSS|SSSMM|MMSSS|SSBo.",
        ".oBBS|SSSmm|mmSSS|SBBo.",
        "..oBB|SSSSS|SSSSS|BBo..",
        "..oBB|BSSSS|SSSSB|BBo..",
        "...oB|jBBjB|BjBBj|ho...",
        "....o|hBjBB|BBjBh|o....",
        ".....|ooooo|ooooo|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|oojHH|HHHoo|.....",
        "....o|jjHHH|HHHHH|o....",
        "...oj|HHHHH|HHHHS|So...",
        "..ojH|HHHHH|HHSSG|Go...",
        "..oHH|HHHHh|SSSSS|SSo..",
        ".ojHH|HHHhS|SSSSS|bbSo.",
        ".ojHH|Hhsds|SSSSS|SwESo",
        ".ohHH|hssdd|SSSSS|SSSSo",
        "..ohB|sSsss|SSSSS|SSSSo",
        "..oBB|SSSSS|SSSSS|SSdso",
        "..oBB|SSSSS|SSSSS|SMo..",
        "...oB|BSSSS|SSSSS|mo...",
        "...oB|BBSSS|SSSSS|So...",
        "....o|BjBBS|SSSSB|Bo...",
        "....o|hBBjB|BBjBB|o....",
        ".....|ohBBB|BBho.|.....",
        ".....|.oooo|ooo..|....."
      ] }
    }
  },
  "socrates": {
    "colors": {
      "o": "#1a1420", "S": "#d8a47c", "G": "#e8bc94", "s": "#b4805c", "d": "#8e5e42", "p": "#d08670",
      "E": "#1e1614", "i": "#f0ebe2", "M": "#7a3a30", "m": "#b0aaa0", "n": "#6a645a", "H": "#b0aaa0",
      "h": "#847e74", "l": "#d0cac0", "B": "#b0aaa0", "b": "#847e74", "R": "#8a7c62", "q": "#a4967a",
      "r": "#6c604a", "v": "#443c2e", "T": "#c8bca0", "t": "#a4967a", "W": "#c8bca0", "w": "#a4967a",
      "Z": "#6c604a", "z": "#443c2e", "J": "#8a7c62", "j": "#6c604a", "y": "#6c604a", "F": "#d8a47c",
      "f": "#b4805c"
    },
    "base": "_robe",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#b4805c", "i": "#b4805c"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        "....o|oGGGS|SSSSo|o....",
        "...oG|GGSSS|SSSSS|so...",
        "..oSG|GSSSS|SSSSS|sso..",
        "..oSS|SSSSS|SSSSS|sso..",
        ".olHS|SSSSS|SSSSS|SHho.",
        ".oHHS|nnSSS|SSSnn|SHho.",
        "olHHS|iEiSS|SSiEi|SHhho",
        "oHHHS|ssSSS|SSSss|SHhho",
        "oHHSS|SSSSs|sSSSS|SSHho",
        ".oHSp|SSSdS|SdSSS|pSHo.",
        ".oBBS|BBBBB|BBBBB|SBBo.",
        ".oBlB|BBBMM|MMBBB|lBBo.",
        ".oBBl|BBBmm|mBBlB|BBbo.",
        "..oBB|lBBBB|BBlBB|Bbo..",
        "..oBl|BBlBB|BlBBb|Bbo..",
        "...oB|BBBlB|BBBbb|bo...",
        "....o|bBBBB|lBBbb|o....",
        ".....|obBBB|BBbbo|.....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ooGGG|SSSoo|.....",
        "....o|GGGSS|SSSSS|o....",
        "...oS|GGSSS|SSSSS|So...",
        "..oSS|SSSSS|SSSSS|SSSo.",
        "..oHS|SSSSS|SSSSS|SSo..",
        ".olHH|SsdsS|SSSSS|nSSo.",
        ".oHHH|SsddS|SSSSi|ESo..",
        ".oHHH|hssSS|SSSSS|SSSo.",
        ".oHHh|SSSSS|SSSSS|SSo..",
        ".oHHh|BSSSS|SSSSS|pSSo.",
        "..oHB|BBSSS|SSBBB|BBo..",
        "..oBB|BBBSS|SBBBB|MBo..",
        "...oB|BBBBB|BBBBB|mBo..",
        "...oB|lBBBB|BBlBB|Bo...",
        "....o|BBlBB|BBBBB|o....",
        "....o|bBBBl|BBBBo|.....",
        ".....|obBBB|BBbo.|.....",
        ".....|.oooo|ooo..|....."
      ] },
      "frontUpper": { "rows": [
        "......|...oTT|TTo...|......",
        "......|ooTTWW|WWTToo|......",
        "....oo|qqTTWW|WWTTRr|oo....",
        "...oqq|qRRTTW|WTTRRr|rro...",
        "..oqqq|RRRRTT|TTRRRR|rrro..",
        "..oqqR|RRRRRT|TRRRRR|Rrro..",
        ".oqqRR|oRRRRR|RRRRRo|RRrro.",
        ".oqqRR|oZZZZZ|ZZZZZo|RRrro.",
        ".oqRRR|ozzzzz|zzzzzo|RRRro.",
        "oqqRRR|RoRRRR|RRRRoR|RRRrro",
        "oqqqqq|qqqqqT|TqqqqR|RRRrro",
        "oqRRRR|RRRRTT|TTRRRR|RRRrro",
        "oqRRRR|RRRRtT|TtRRRR|RRrrro",
        "oqRRRR|RRRRRR|RRRRRR|Rrrrro",
        ".oqRRR|RRRRRR|RRRRRR|rrrro.",
        ".oqqRR|RRRRRR|RRRRRR|Rrro..",
        "..oqRR|RRrRRR|RRrRRR|rro...",
        "...ooq|RRrRRR|RRrRRR|roo...",
        "....oq|RRrRRR|RRRrRR|ro....",
        "....oq|RRrRRR|RRRrRR|ro...."
      ] },
      "frontUpperGesture": { "rows": [
        "......|...oTT|TTo...|......",
        "......|ooTTWW|WWTToo|......",
        "....oo|qqTTWW|WWTTRr|oo....",
        "...oqq|qRRTTW|WTTRRr|rro...",
        "..oqqq|RRRRTT|TTRRRR|rrro..",
        "..oqqR|RRRRRT|TRRRRR|Rrro..",
        ".oqqRR|oRRRRR|RRRRRo|RRrro.",
        ".oqqRR|oZZZZZ|ZZZZZo|RRrro.",
        ".oqRRR|ozzzzz|zzzzzo|RRRro.",
        "oqqRRR|RoRRRR|RRRRoR|RRRrro",
        ".oqRRR|RRRRRo|TqqqqR|RRRrro",
        ".oqRRR|RRRRRo|TTRRRR|RRRrro",
        ".oqRRR|RRRRRo|TtRRRR|RRrrro",
        ".oqRRR|RRRRRR|RRRRRR|Rrrrro",
        ".oqRRR|RRRRRR|RRRRRR|rrrro.",
        ".oqqRR|RRRRRR|RRRRRR|Rrro..",
        "..oqRR|RRrRRR|RRrRRR|rro...",
        "...ooq|RRrRRR|RRrRRR|roo...",
        "....oq|RRrRRR|RRRrRR|ro....",
        "....oq|RRrRRR|RRRrRR|ro...."
      ] }
    }
  },
  "arendt": {
    "colors": {
      "o": "#1a1420", "S": "#ecc4a4", "G": "#f8dcc4", "s": "#c89a80", "d": "#a4765e", "p": "#e4a08e",
      "E": "#2a1e1c", "w": "#f0ebe2", "M": "#a85a5a", "m": "#ecc4a4", "b": "#2a2228", "H": "#3a3036",
      "h": "#221c22", "j": "#5a4e56", "X": "#f4f1ea", "x": "#c9c3b5", "R": "#2e3a4a", "q": "#44526a",
      "r": "#222c38", "v": "#141a24", "T": "#26303e", "t": "#1c242e", "W": "#f2efe6", "K": "#f2efe6",
      "U": "#9a9aa8", "L": "#2e3a4a", "N": "#222c38", "F": "#1a1418", "f": "#2e2830"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#c89a80", "w": "#c89a80"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        "....o|ojjjH|HHHHo|o....",
        "...oj|jjHHH|HHHHH|ho...",
        "..ojj|HHHHH|HHHHh|hho..",
        "..ojH|HHHHh|SSSHH|hho..",
        ".ojHH|HhSSS|GGSSS|Hhho.",
        ".ojHH|SSSSS|SSSSS|Shho.",
        ".ojHS|bbbSS|SSbbb|Shho.",
        "ojjHS|wESSS|SSSEw|Shhho",
        "ojHHS|ssSSS|sSSss|ShHho",
        "ojHhS|SSSSS|sSSSS|ShHho",
        ".ohhs|pSSSs|dSSSp|shho.",
        "..oHs|SSSMM|MMSSS|sHo..",
        "...os|SSSSm|mSSSs|so...",
        "....o|sSSSS|SSSSs|o....",
        ".....|ooooo|ooooo|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|oojjH|HHHoo|.....",
        "....o|jjHHH|HHHHH|o....",
        "...oj|jHHHH|HHHHH|Ho...",
        "..ojH|HHHHH|HHHHS|SSo..",
        "..ojH|HHHHH|HhSSG|GSSo.",
        ".ojHH|HHHHH|hSSSS|SSo..",
        ".ojHH|HHHHh|SSSSS|bbSo.",
        ".ojHH|HHHHh|SSSSS|SwESo",
        ".ohHH|HHHhs|SSSSS|SSSSo",
        ".ohHH|HHhss|SSSSS|SSsso",
        "..ohH|Hhsss|SSSSS|SSo..",
        "...oh|hsSSS|SSSSS|Mo...",
        "....o|sSSSS|SSSSS|mo...",
        ".....|ossSS|SSSSo|o....",
        ".....|.oooo|ooooo|....."
      ] },
      "collarFront": { "off": [0, 14], "rows": [
        "......|..oXXo|oXXo..|......",
        "......|..oXxX|XxXo..|......",
        "......|...oXo|oXo...|......"
      ] },
      "collarSide": { "off": [0, 14], "rows": [
        "......|....oX|Xo....|......",
        "......|.....o|Xxo...|......"
      ] }
    }
  },
  "rousseau": {
    "colors": {
      "o": "#1a1420", "S": "#e8bc98", "G": "#f6d6b8", "s": "#c4927a", "d": "#a06a54", "p": "#e09c88",
      "E": "#2a1e1c", "w": "#f0ebe2", "M": "#9a4a44", "m": "#e8bc98", "b": "#3a2a20", "H": "#4a3428",
      "h": "#2e2018", "C": "#6a4a30", "k": "#8a6a48", "x": "#4a321e", "n": "#a88a66", "R": "#5a3a5e",
      "q": "#744e78", "r": "#422a46", "v": "#2a1a2e", "T": "#6a4a30", "t": "#4a321e", "W": "#f2efe6",
      "K": "#f2efe6", "U": "#c8a860", "L": "#422a46", "N": "#2a1a2e", "F": "#1e1814", "f": "#3a302a"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#c4927a", "w": "#c4927a"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        "....o|onkkC|CCCxo|o....",
        "...on|kkCCC|CCCCx|xo...",
        "..onk|CCnCC|CnCCC|xxo..",
        "..okC|CCCCC|CCCCC|xxo..",
        ".onkC|nCCCn|CCCnC|Cxxo.",
        ".okCC|CCCCC|CCCCC|CCxo.",
        ".oxxx|xxxxx|xxxxx|xxxo.",
        "..oHS|SSSGG|SSSSS|SHo..",
        "..oHS|bbbSS|SSbbb|SHo..",
        ".osHS|wESSS|SSSEw|SHso.",
        ".osSS|ssSSS|sSSss|SSso.",
        "..oSS|SSSSs|dSSSS|SSo..",
        "..oSs|SSsMM|MMsSS|sSo..",
        "...os|SSSSm|mSSSs|so...",
        "....o|sSSSS|SSSSs|o....",
        ".....|ooooo|ooooo|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        "....o|onkkC|CCCoo|.....",
        "...on|kkCCC|CCCCx|o....",
        "..onk|CCnCC|CnCCC|xo...",
        "..okC|CCCCC|CCCCC|xxo..",
        ".onkC|nCCCn|CCCnC|Cxo..",
        ".okCC|CCCCC|CCCCC|CCxo.",
        ".oxxx|xxxxx|xxxxx|xxo..",
        "..oHH|HHHhS|SSSSS|SSo..",
        "..oHH|HHhsd|sSSSS|bbSo.",
        "..ohH|Hhsdd|SSSSS|SwESo",
        "...oh|hssSS|SSSSS|SSSSo",
        "...os|SSSSS|SSSSS|SSsso",
        "....o|sSSSS|SSSSS|MSo..",
        "....o|sSSSS|SSSSS|mo...",
        ".....|ossSS|SSSSo|o....",
        ".....|.oooo|ooooo|....."
      ] },
      "collarFront": { "off": [0, 14], "rows": [
        "......|.oCkCn|CCnCko|......",
        ".....o|CnCxCC|xCCnCC|o.....",
        "......|oxxoo.|.ooxxo|......"
      ] },
      "collarSide": { "off": [0, 14], "rows": [
        "......|...oCk|Co....|......",
        "......|..oCnC|kCo...|......",
        "......|...oxx|xo....|......"
      ] }
    }
  },
  "kautilya": {
    "colors": {
      "o": "#1a1420", "S": "#b07a52", "G": "#c48e64", "s": "#8e5c3a", "d": "#6e4228", "p": "#b06a52",
      "E": "#1a1210", "i": "#f0e8dc", "M": "#6a2a22", "m": "#b07a52", "b": "#1e1a1d", "H": "#1e1a1d",
      "h": "#0e0c0e", "g": "#f0ece0", "k": "#c83a3a", "R": "#c47a2e", "q": "#dc9a4a", "r": "#9a5a1e",
      "v": "#6a3a12", "T": "#f0e6cc", "t": "#cdbb92", "W": "#f0e6cc", "w": "#cdbb92", "Z": "#9a5a1e",
      "z": "#6a3a12", "J": "#7a3a1e", "j": "#4a2210", "y": "#4a2210", "F": "#6a4a30", "f": "#8a6a48"
    },
    "base": "_robe",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#8e5c3a", "i": "#8e5c3a"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooh|Hoo..|.....",
        "....o|oGGGS|SSSSo|o....",
        "...oG|GGSSS|SSSSS|so...",
        "..oSG|GSSSS|SSSSS|sso..",
        "..oSS|ggggg|ggggg|sso..",
        ".oSSS|SSSSk|kSSSS|Ssso.",
        ".oSSS|ggggg|ggggg|Ssso.",
        ".oSSS|bbbSS|SSbbb|Ssso.",
        "osSSS|iESSS|SSSEi|SSsso",
        "osSSS|ssSSS|sSSss|SSsso",
        ".osSS|SSSSs|dSSSS|SSso.",
        "..oSS|SSSSs|ssSSS|SSo..",
        "..oSs|SSMMM|MMMSS|sSo..",
        "...os|SSSSm|mSSSs|so...",
        "....o|sSSSS|SSSSs|o....",
        ".....|ooooo|ooooo|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        "...oo|ooGGG|SSSoo|.....",
        "..ohH|oGGSS|SSSSS|o....",
        "..oHo|SGSSS|SSSSS|So...",
        ".ohHo|SSSSS|SSggg|SSo..",
        ".oHho|SSSSS|SSSSS|kSo..",
        "..ooS|SSSSS|SSggg|SSo..",
        "..oSS|SsdsS|SSSSS|bbbSo",
        "..oSS|SsddS|SSSSS|SiESo",
        "..osS|ssSSS|SSSSS|SSSSo",
        "...oS|SSSSS|SSSSS|SSdso",
        "...os|SSSSS|SSSSS|SSo..",
        "....o|sSSSS|SSSSS|MSo..",
        "....o|sSSSS|SSSSS|mo...",
        ".....|ossSS|SSSSo|So...",
        ".....|.oooo|ooooo|o...."
      ] }
    }
  },
  "smith": {
    "colors": {
      "o": "#1a1420", "S": "#e8bea0", "G": "#f6d8c0", "s": "#c69a7e", "d": "#a2745c", "p": "#e0a08c",
      "E": "#2a1e1c", "w": "#f0ebe2", "M": "#9a5a50", "m": "#e8bea0", "b": "#9a9080", "H": "#e8e4dc",
      "h": "#b8b2a8", "j": "#ffffff", "n": "#1a1418", "R": "#2e4a48", "q": "#466664", "r": "#223836",
      "v": "#142422", "T": "#263e3c", "t": "#1c302e", "W": "#f2efe6", "K": "#f2efe6", "U": "#c8a860",
      "L": "#223836", "N": "#142422", "F": "#1e1814", "f": "#3a302a"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#c69a7e", "w": "#c69a7e"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        "....o|ojjjH|HHHHo|o....",
        "...oj|jjHHH|HHHHH|ho...",
        "..ojj|HHHHH|HHHHH|hho..",
        ".ojjH|HHSGG|GSSHH|Hhho.",
        ".ojHH|SSSGG|SSSSS|Hhho.",
        "ojjHS|SSSSS|SSSSS|Shhho",
        "ojHHS|bbSSS|SSSbb|Shhho",
        "ojHHS|wESSS|SSSEw|Shhho",
        ".oHhS|SSSSs|sSSSS|Shho.",
        ".ohhS|pSSSs|dSSSp|Shho.",
        "..ooS|SSSSS|SSSSS|Soo..",
        "...oS|SSsMM|MMsSS|So...",
        "...os|SSSSm|mSSSs|so...",
        "...os|sSSSS|SSSSs|so...",
        "....o|ossss|sssso|o....",
        ".....|ooooo|ooooo|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        "....o|ojjHH|HHHoo|.....",
        "...oj|jHHHH|HHHHH|o....",
        "..ojH|HHHHH|HHHHH|So...",
        "..oHH|HHHHH|HHHSS|GSo..",
        ".ojHH|HHHHH|HHSSS|SSo..",
        ".oHHH|HHHHH|hSSSS|bSo..",
        ".oHHH|HHHHh|sSSSS|wESo.",
        ".ohHH|HHHhs|dSSSS|ssSo.",
        "..ohH|HHhss|SSSSS|SSSSo",
        "..ono|hhsss|SSSSS|SSdso",
        ".onnn|ossSS|SSSSS|SSo..",
        "..ono|.osSS|SSSSS|MSo..",
        "...oH|o.osS|SSSSS|mo...",
        "...oh|o..os|SSSSs|so...",
        "....o|...os|sssoo|.....",
        ".....|....o|ooo..|....."
      ] }
    }
  },
  "lincoln": {
    "colors": {
      "o": "#1a1420", "S": "#d8a882", "G": "#e8c09c", "s": "#b4845e", "d": "#8e6244", "p": "#c8907a",
      "E": "#1e1614", "e": "#efe8dc", "M": "#7a4038", "m": "#d8a882", "b": "#1e1a1c", "H": "#2e2426",
      "h": "#181416", "k": "#564844", "B": "#4a3830", "n": "#2e221e", "R": "#2a2830", "q": "#3c3a46",
      "r": "#1c1a22", "v": "#121118", "T": "#33303d", "t": "#27252f", "W": "#ece8de", "K": "#141216",
      "U": "#3c3a46", "L": "#2a2830", "N": "#1c1a22", "F": "#1a1214", "f": "#2e2428", "X": "#24202a",
      "x": "#3c3644", "Y": "#121016", "a": "#3a2e2c", "A": "#54443e"
    },
    "base": "_coat",
    "hatLift": 4,
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#b4845e", "e": "#b4845e"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookHH|HHkko|.....",
        "....o|kHkHH|HHkHk|o....",
        "...ok|HHHkH|HkHHH|ko...",
        "..okH|HHHHH|HHhHH|Hko..",
        "..oHH|HSSGG|GGSHH|HHo..",
        ".ohHS|bbbSS|SSbbb|SHho.",
        "osSHS|eESSS|SSSEe|SHSso",
        "osSSS|ssSSS|SSSss|SSSso",
        ".osSS|SSSSs|dSSSS|SSso.",
        ".osdS|SSSsd|dsSSS|Sdso.",
        "..oSS|SSSMM|MMSSS|SSo..",
        "..oBS|SSSmm|mmSSS|SBo..",
        "..oBB|SSSSS|SSSSS|BBo..",
        "...oB|BSSSS|SSSSB|Bo...",
        "...oB|BBBBB|BBBBB|Bo...",
        "....o|BBnBB|BBnBB|o....",
        ".....|oBBBB|BBBBo|.....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkH|HHHoo|.....",
        "....o|kkHHH|HHHHH|o....",
        "...ok|HHHHH|HHHHH|Ho...",
        "..okH|HHHHH|HHHHH|So...",
        "..oHH|HHHHH|HhSSG|GSSo.",
        ".okHH|HHHHh|SSSSS|bbSSo",
        ".okHH|Hhsds|SSSSS|SeESo",
        ".ohHH|hssdd|SSSSS|SSSSo",
        "..ohH|hssSS|SSSSS|SSdso",
        "..oBh|hsSSd|SSSSS|SSo..",
        "..oBB|sSSSS|SSSSS|MSo..",
        "..oBB|SSSSS|SSSSm|So...",
        "...oB|BSSSS|SSSSS|o....",
        "...oB|BBSSS|SSSBB|o....",
        "....o|BBBBB|BBBBB|Bo...",
        ".....|onBBB|nBBBo|.....",
        ".....|.oooo|oooo.|....."
      ] },
      "headHatFront": { "rows": [
        "....|oooo|oooo|oooo|....",
        "....|oXxX|XXXX|XXYo|....",
        "....|oXxX|XXXX|XXYo|....",
        "....|oXxX|XXXX|XXYo|....",
        "....|oXxX|XXXX|XXYo|....",
        "....|oXxX|XXXX|XXYo|....",
        "....|oXxX|XXXX|XXYo|....",
        "....|oaAa|aaaa|aaao|....",
        "....|oaAa|aaaa|aaao|....",
        ".oXx|XXXX|XXXX|XXXX|Yo..",
        ".ooo|oooo|oooo|oooo|oo.."
      ] },
      "headHatSide": { "rows": [
        "...o|oooo|oooo|ooo.|....",
        "...o|XxXX|XXXX|XYo.|....",
        "...o|XxXX|XXXX|XYo.|....",
        "...o|XxXX|XXXX|XYo.|....",
        "...o|XxXX|XXXX|XYo.|....",
        "...o|XxXX|XXXX|XYo.|....",
        "...o|XxXX|XXXX|XYo.|....",
        "...o|aAaa|aaaa|aao.|....",
        "...o|aAaa|aaaa|aao.|....",
        ".oXx|XXXX|XXXX|XXXX|XYo.",
        ".ooo|oooo|oooo|oooo|ooo."
      ] }
    },
    "poses": {
      "frontStand": { "size": [24, 44], "foot": [12, 43], "layers": [
        {"part": "coatFront", "at": [0, 19]},
        {"part": "legsStand", "at": [0, 35]},
        {"part": "collarFront", "at": [0, 6]},
        {"part": "headFront", "at": [2, 6]},
        {"part": "headHatFront", "at": [2, 0]}
      ] },
      "frontWalkA": { "size": [24, 44], "foot": [12, 43], "layers": [
        {"part": "coatFront", "at": [0, 19]},
        {"part": "legsWalk", "at": [0, 35]},
        {"part": "collarFront", "at": [0, 6]},
        {"part": "headFront", "at": [2, 6]},
        {"part": "headHatFront", "at": [2, 0]}
      ] },
      "frontWalkB": { "size": [24, 44], "foot": [12, 43], "layers": [
        {"part": "coatFront", "at": [0, 19]},
        {"part": "legsWalk", "at": [0, 35], "mirror": true},
        {"part": "collarFront", "at": [0, 6]},
        {"part": "headFront", "at": [2, 6]},
        {"part": "headHatFront", "at": [2, 0]}
      ] },
      "sideStand": { "size": [24, 44], "foot": [12, 43], "layers": [
        {"part": "sideCoat", "at": [0, 19]},
        {"part": "sideLegsStand", "at": [0, 35]},
        {"part": "collarSide", "at": [0, 6]},
        {"part": "headSide", "at": [2, 6]},
        {"part": "headHatSide", "at": [2, 0]}
      ] },
      "sideWalk": { "size": [24, 44], "foot": [12, 43], "layers": [
        {"part": "sideCoat", "at": [0, 19]},
        {"part": "sideLegsWalk", "at": [0, 35]},
        {"part": "collarSide", "at": [0, 6]},
        {"part": "headSide", "at": [2, 6]},
        {"part": "headHatSide", "at": [2, 0]}
      ] },
      "sitFront": { "size": [24, 36], "foot": [12, 36], "layers": [
        {"part": "coatFront", "at": [0, 19]},
        {"part": "collarFront", "at": [0, 6]},
        {"part": "headFront", "at": [2, 6]},
        {"part": "headHatFront", "at": [2, 0]}
      ] },
      "sitFrontTalk": { "size": [24, 36], "foot": [12, 36], "layers": [
        {"part": "coatFrontGesture", "at": [0, 19]},
        {"part": "collarFront", "at": [0, 6]},
        {"part": "headFront", "at": [2, 6]},
        {"part": "armRaise", "at": [0, 17]},
        {"part": "headHatFront", "at": [2, 0]}
      ] },
      "sitSide": { "size": [24, 42], "foot": [9, 40], "layers": [
        {"part": "sideCoat", "at": [0, 19], "rows": 12},
        {"part": "sitSideLower", "at": [0, 31]},
        {"part": "collarSide", "at": [0, 6]},
        {"part": "headSide", "at": [2, 6]},
        {"part": "headHatSide", "at": [2, 0]}
      ] }
    }
  },
  "churchill": {
    "colors": {
      "o": "#1a1420", "S": "#eab898", "G": "#f6d0b4", "s": "#c89476", "d": "#a0705a", "p": "#e49a88",
      "E": "#2a1e1c", "e": "#efe8dc", "M": "#9a5048", "m": "#eab898", "b": "#c8a888", "H": "#d8c0a0",
      "h": "#b09878", "k": "#ecdcc4", "c": "#7a5030", "C": "#4a3020", "a": "#e8783a", "R": "#26262e",
      "q": "#383844", "r": "#1a1a22", "v": "#101016", "T": "#30303a", "t": "#24242c", "W": "#f2efe6",
      "K": "#24386a", "U": "#383844", "L": "#3a3a42", "N": "#26262e", "F": "#1a1214", "f": "#2e2428",
      "Y": "#3a5a9a", "A": "#24386a", "X": "#e8e4dc"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#c89476", "e": "#c89476"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ooSSG|GSSoo|.....",
        "....o|SSSGG|GGSSS|o....",
        "...oS|SSSSG|GSSSS|So...",
        "..oSS|SSSSS|SSSSS|SSo..",
        "..okS|SSSSS|SSSSS|Sko..",
        ".okHS|bbSSS|SSSbb|SHko.",
        "osSHS|eESSS|SSSEe|SHSso",
        "osSSS|ssSSS|SSSss|SSSso",
        "osSpS|SSSSs|dSSSS|SpSso",
        "osSpp|SSSsd|dsSSS|ppSso",
        "osSSS|SSSMM|MMccc|caSso",
        ".osSS|SSSmm|mmCCC|CCso.",
        ".osSS|SSSSS|SSSSS|SSso.",
        "..oss|SSSSS|SSSSS|sso..",
        "...oo|ssSSS|SSSss|oo...",
        ".....|ooooo|ooooo|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ooSSS|GGSoo|.....",
        "....o|SSSSS|SGGSS|o....",
        "...oS|SSSSS|SSSSS|So...",
        "..oSS|SSSSS|SSSSS|SSSo.",
        "..okS|SSSSS|SSSSS|SSSo.",
        ".okHk|SSSSS|SSSSS|bbSo.",
        ".okHH|hsdsS|SSSSS|SeEo.",
        ".ohHh|ssddS|SSSSS|SSSSo",
        "..ohh|ssSSS|SSSSS|SSdo.",
        "..oss|SSSSS|SpSSS|SSSo.",
        "..osS|SSSSS|SSSSS|Mccca",
        "..osS|SSSSS|SSSSS|mCCo.",
        "..oss|SSSSS|SSSSS|So...",
        "...os|sSSSS|SSSSS|So...",
        "....o|ossSS|SSsoo|.....",
        ".....|.oooo|oooo.|....."
      ] },
      "collarFront": { "off": [0, 17], "rows": [
        "......|...XY.|.YY...|......",
        "......|...YYA|AYY...|......",
        "......|...YY.|.YX...|......"
      ] }
    }
  },
  "gandhi": {
    "colors": {
      "o": "#1a1420", "S": "#a8724c", "G": "#c08a62", "s": "#8a5a3a", "d": "#6a4228", "p": "#b0705a",
      "E": "#1a1210", "e": "#e8e0d0", "M": "#5a2a22", "m": "#a8724c", "b": "#c8c4bc", "l": "#dcd8d0",
      "g": "#3a3438", "B": "#ecebe6", "n": "#b8b4aa", "R": "#ece6d8", "q": "#faf6ee", "r": "#c8c0ae",
      "v": "#9a927e", "T": "#f6f2e8", "t": "#d8d0bc", "W": "#ece6d8", "w": "#c8c0ae", "Z": "#d8d0be",
      "z": "#b0a690", "J": "#d0d0d8", "j": "#8a8a96", "y": "#8a8a96", "F": "#6a4a30", "f": "#8a6a48"
    },
    "base": "_robe",
    "talk": {"M": "#2a1010", "m": "#4a1e1a"},
    "blink": {"E": "#8a5a3a"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ooSSG|GSSoo|.....",
        "....o|SSSGG|GGSSS|o....",
        "...oS|SSSSG|GSSSS|So...",
        "..oSS|SSSSS|SSSSS|SSo..",
        "..oSS|SSSSS|SSSSS|SSo..",
        ".olSS|bbSSS|SSSbb|SSlo.",
        ".olSg|gggSS|SSggg|gSlo.",
        "osSSg|eEggg|gggEe|gSSso",
        "osSSg|gggSs|dSggg|gSSso",
        "osSSS|SSSsd|dsSSS|SSSso",
        ".osSS|SnBBB|BBBnS|SSso.",
        ".osSS|SSMMM|MMMSS|SSso.",
        "..osS|SSSmm|mmSSS|Sso..",
        "...os|SSSSS|SSSSS|so...",
        "....o|ossss|sssso|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ooSSG|GSSoo|.....",
        "....o|SSSSS|GGSSS|o....",
        "...oS|SSSSS|SSSSS|So...",
        "..oSS|SSSSS|SSSsS|SSSo.",
        "..olS|SSSSS|SsSSG|GSSo.",
        ".ollS|SSSSs|SSSSS|gggo.",
        ".olSS|Sssds|ggggg|gEgSo",
        ".ollS|sssdd|SSSSS|gggSo",
        "..olS|sssSS|SSSSS|SSdso",
        "...os|ssSSS|SSSnB|BBo..",
        "...os|sSSSS|SSSSB|MSo..",
        "....o|sSSSS|SSSSm|o....",
        ".....|osSSS|SSSSS|o....",
        ".....|.ossS|SSSso|.....",
        ".....|..ooo|oooo.|....."
      ] }
    }
  },
  "washington": {
    "colors": {
      "o": "#1a1420", "S": "#ecc0a0", "G": "#f8d8c0", "s": "#cc9c80", "d": "#a87a60", "p": "#e4a090",
      "E": "#2a2430", "e": "#efe8dc", "M": "#a05a50", "m": "#ecc0a0", "b": "#a89c90", "H": "#e8e4dc",
      "h": "#bdb6aa", "k": "#f8f6f0", "x": "#1a1418", "R": "#2a3a6a", "q": "#3e5288", "r": "#1e2a4e",
      "v": "#141c34", "T": "#c8a870", "t": "#a08450", "W": "#f2efe6", "K": "#f2efe6", "U": "#d4a24c",
      "L": "#c8a870", "N": "#a08450", "F": "#1e1618", "f": "#3a2e30"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#cc9c80", "e": "#cc9c80"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookHH|HHkoo|.....",
        "....o|kkHHH|HHHkk|o....",
        "...ok|HHHHH|HHHHH|ko...",
        "..okH|HHHHH|HHHHH|Hko..",
        "..okH|SSSGG|GGSSS|Hko..",
        ".okhS|bbbSS|SSbbb|Shko.",
        "okkhS|eESSS|SSSEe|Shkko",
        "ohhhS|ssSSS|SSSss|Shhho",
        "okkhS|SSSSs|dSSSS|Shkko",
        "ohhsS|SSSSS|SSSSS|Sshho",
        ".ohsS|SSSMM|MMSSS|Ssho.",
        "..osS|SSSSS|SSSSS|Sso..",
        "...os|SSSSS|SSSSS|so...",
        "....o|ossss|sssso|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkH|HHHoo|.....",
        "....o|kkHHH|HHHHH|o....",
        "...ok|HHHHH|HHHHH|So...",
        "..okH|HHHHH|HHHhS|SSo..",
        "..oHH|HHHHH|HhSSG|GSSo.",
        ".okHo|kkkho|SSSSS|bbSo.",
        ".okHo|hhhho|SSSSS|SeESo",
        ".ohHH|kkkdd|SSSSS|SssSo",
        "oxxhH|hssSS|SSSSS|SSdso",
        "oxxoh|hsSSS|SSSSS|SSo..",
        ".oHoh|sSSSS|SSSSS|Mo...",
        ".oHoo|sSSSS|SSSSm|So...",
        ".oho.|osSSS|SSSSS|So...",
        "..o..|.ossS|SSSso|.....",
        ".....|..ooo|oooo.|....."
      ] }
    }
  },
  "jefferson": {
    "colors": {
      "o": "#1a1420", "S": "#ecc0a0", "G": "#f8d8c0", "s": "#cc9c80", "d": "#a87a60", "p": "#e0a08c",
      "E": "#2a2430", "e": "#efe8dc", "M": "#a05a50", "m": "#ecc0a0", "b": "#a8684a", "H": "#c4805a",
      "h": "#9a5a3c", "k": "#dca07a", "x": "#1a1418", "R": "#5a4030", "q": "#74563f", "r": "#402c20",
      "v": "#2a1c14", "T": "#4c3628", "t": "#3a2a1e", "W": "#f2efe6", "K": "#f2efe6", "U": "#8a6a4a",
      "L": "#3a2e28", "N": "#2a201c", "F": "#1e1618", "f": "#3a2e30"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#cc9c80", "e": "#cc9c80"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookHH|HHkoo|.....",
        "....o|kkHHH|HHHkk|o....",
        "...ok|HHHHH|HHHHH|ko...",
        "..okH|HHHHH|HHHHH|Hko..",
        "..oHH|HSSGG|GGSSH|HHo..",
        ".okHS|bbbSS|SSbbb|SHko.",
        "okHHS|eESSS|SSSEe|SHHko",
        "okHhS|ssSSS|SSSss|ShHko",
        "okHhS|SSSSs|dSSSS|ShHko",
        ".ohhp|SSSSS|SSSSS|phho.",
        "..ohS|SSSMM|MMSSS|Sho..",
        "...os|SSSmm|mmSSS|so...",
        "....o|sSSSS|SSSSs|o....",
        ".....|oosss|sssoo|.....",
        ".....|..ooo|ooo..|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkH|HHHoo|.....",
        "....o|kkHHH|HHHHH|o....",
        "...ok|HHHHH|HHHHH|So...",
        "..okH|HHHHH|HHHhS|SSSo.",
        "..oHH|HHHHH|HhSSG|GSSo.",
        ".okHH|HHHHh|SSSSS|bbSo.",
        ".okHH|Hhsds|SSSSS|SeESo",
        ".ohHH|hssdd|SSSSS|SSSSo",
        ".ohHH|hssSS|SSSSS|SSdso",
        ".ohHh|hsSSS|SSSSS|SSo..",
        ".oxoh|sSSSS|SSSSS|Mo...",
        "..oho|sSSSS|SSSSm|So...",
        "...o.|osSSS|SSSSS|o....",
        ".....|.ossS|SSSso|.....",
        ".....|..ooo|oooo.|....."
      ] }
    }
  },
  "mandela": {
    "colors": {
      "o": "#1a1420", "S": "#6e4632", "G": "#885c44", "s": "#56341f", "d": "#3e2616", "p": "#7e4a3a",
      "E": "#140c0a", "e": "#e8e0d0", "M": "#3a1c16", "m": "#6e4632", "b": "#3a3030", "X": "#f0ece0",
      "H": "#cfcbc4", "h": "#a8a49c", "k": "#e8e6e0", "R": "#c8902c", "q": "#e0b04c", "r": "#9a6a20",
      "v": "#6a4a18", "T": "#b07a24", "t": "#8a5a1c", "W": "#c8902c", "K": "#c8902c", "U": "#7a3a1a",
      "L": "#3a3a3e", "N": "#26262a", "F": "#1a1214", "f": "#2e2428"
    },
    "base": "_coat",
    "talk": {"M": "#2a1010", "m": "#3a1a16"},
    "blink": {"E": "#56341f", "e": "#56341f"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookHH|HHkoo|.....",
        "....o|kHHhH|HhHHk|o....",
        "...ok|HhHHH|HHHhH|ko...",
        "..oHH|HHHHH|HHHHH|HHo..",
        "..oHH|SSSGG|GGSSS|HHo..",
        ".ohHS|bbbSS|SSbbb|SHho.",
        "osSHS|eESSS|SSSEe|SHSso",
        "osSSS|ssSSS|SSSss|SSSso",
        ".osSS|SSSSs|dSSSS|SSso.",
        ".osSp|SSSdS|SdSSS|pSso.",
        "..osS|SSMXX|XXMSS|Sso..",
        "...os|SSSMM|MMSSS|so...",
        "....o|sSSSS|SSSSs|o....",
        ".....|oosss|sssoo|.....",
        ".....|..ooo|ooo..|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkh|HHHoo|.....",
        "....o|kkHHh|HHHHH|o....",
        "...ok|HHHHH|hHHHH|So...",
        "..okH|HHHHH|HHHhS|SSSo.",
        "..oHH|HHHHH|HhSSG|GSSo.",
        ".okHH|HHHHh|SSSSS|bbbo.",
        ".okHH|Hhsds|SSSSS|SsEo.",
        ".ohHH|hssdd|SSSSS|SSSSo",
        "..ohs|hssSS|SSSSS|SdSo.",
        "...os|ssSSS|SSSSS|SSo..",
        "...oh|sSSSS|SSSSM|XSo..",
        "....o|sSSSS|SSSMM|So...",
        ".....|osSSS|SSSSS|o....",
        ".....|.ossS|SSSso|.....",
        ".....|..ooo|oooo.|....."
      ] }
    }
  },
  "king": {
    "colors": {
      "o": "#1a1420", "S": "#7a4e34", "G": "#92644a", "s": "#603c26", "d": "#4a2c1a", "p": "#8a5440",
      "E": "#140c0a", "e": "#e8e0d0", "M": "#4a2420", "m": "#7a4e34", "b": "#1e1a1d", "H": "#1e1a1d",
      "h": "#141014", "k": "#3a3238", "B": "#1e1a1d", "R": "#2a2a30", "q": "#3c3c46", "r": "#1e1e24",
      "v": "#121216", "T": "#24242a", "t": "#1a1a20", "W": "#f2efe6", "K": "#3a3a4a", "U": "#3c3c46",
      "L": "#2a2a30", "N": "#1e1e24", "F": "#141012", "f": "#2a2426"
    },
    "base": "_coat",
    "talk": {"M": "#2a1010", "m": "#3a1a16"},
    "blink": {"E": "#603c26", "e": "#603c26"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookHH|HHkoo|.....",
        "....o|kHHHH|HHHHk|o....",
        "...ok|HHHHH|HHHHH|ko...",
        "..okH|HHHHH|HHHHH|Hko..",
        "..oHH|SSSGG|GGSSS|HHo..",
        ".ohHS|bbbSS|SSbbb|SHho.",
        "osSHS|eESSS|SSSEe|SHSso",
        "osSSS|ssSSS|SSSss|SSSso",
        ".osSS|SSSSs|dSSSS|SSso.",
        ".osSS|SSSdS|SdSSS|SSso.",
        "..osS|SSBBB|BBBSS|Sso..",
        "...os|SSSMM|MMSSS|so...",
        "....o|sSSmm|mmSSs|o....",
        ".....|oosss|sssoo|.....",
        ".....|..ooo|ooo..|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkH|HHHoo|.....",
        "....o|kkHHH|HHHHH|o....",
        "...ok|HHHHH|HHHHH|So...",
        "..okH|HHHHH|HHHhS|SSSo.",
        "..oHH|HHHHH|HhSSG|GSSo.",
        ".okHH|HHHHh|SSSSS|bbSo.",
        ".okHH|Hhsds|SSSSS|SeEo.",
        ".ohHH|hssdd|SSSSS|SSSSo",
        "..ohH|hssSS|SSSSS|SdSo.",
        "...oh|hsSSS|SSSSB|BBo..",
        "...oh|sSSSS|SSSSS|MSo..",
        "....o|sSSSS|SSSSm|So...",
        ".....|osSSS|SSSSS|So...",
        ".....|.ossS|SSSso|.....",
        ".....|..ooo|oooo.|....."
      ] },
      "collarFront": { "off": [0, 17], "rows": [
        "......|.....K|K.....|......",
        "......|.....K|K.....|......"
      ] }
    }
  },
  "douglass": {
    "colors": {
      "o": "#1a1420", "S": "#8a5a3c", "G": "#a2704e", "s": "#6e442a", "d": "#52301c", "p": "#9a6048",
      "E": "#140c0a", "e": "#e8e0d0", "M": "#3a1c16", "m": "#d8d4cc", "b": "#9a968e", "H": "#d8d4cc",
      "h": "#9a968e", "k": "#f2f0ea", "B": "#dcd8d0", "n": "#a8a49c", "R": "#2e2a2a", "q": "#423c3c",
      "r": "#201c1c", "v": "#141010", "T": "#262222", "t": "#1c1818", "W": "#f2efe6", "K": "#1a1416",
      "U": "#423c3c", "L": "#2e2a2a", "N": "#201c1c", "F": "#141012", "f": "#2a2426"
    },
    "base": "_coat",
    "talk": {"M": "#2a1010", "m": "#3a1a16"},
    "blink": {"E": "#6e442a", "e": "#6e442a"},
    "parts": {
      "headFront": { "rows": [
        ".....|.oooo|oooo.|.....",
        "....o|okkHH|HHkko|o....",
        "...ok|kHHHH|HHHHk|ko...",
        "..okH|HHHHH|HhHHH|Hko..",
        ".okHH|HHHHH|hhHHH|HHko.",
        ".okHH|HSSGG|GGSSH|HHko.",
        "okHHS|bbbSS|SSbbb|SHHko",
        "okHHS|eESSS|SSSEe|SHHko",
        "ohHhS|ssSSS|SSSss|ShHho",
        "ohHhS|SSSSs|dSSSS|ShHho",
        ".ohBB|SSSdS|SdSSS|BBho.",
        "..oBB|BBBBB|BBBBB|BBo..",
        "..oBB|BBBMM|MMBBB|BBo..",
        "..oBB|nBBmm|mmBBn|BBo..",
        "...oB|BBnBB|BBnBB|Bo...",
        "....o|BBBBB|BBBBB|o....",
        ".....|ooBBB|BBBoo|.....",
        ".....|..ooo|ooo..|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|HHHoo|.....",
        "...oo|kkHHH|HHHHH|o....",
        "..okH|HHHHH|HHHHS|So...",
        ".okHH|HHHHH|HHSSS|GSo..",
        ".oHHH|HHHHH|hSSSG|GSSo.",
        "okHHH|HHHhH|SSSSS|bbSSo",
        "oHHHH|HHsdH|SSSSS|SeESo",
        "ohHHH|HHddH|SSSSS|SSSSo",
        ".ohHH|HHhBB|SSSSS|SSdso",
        "..oBB|BBBBS|SSSSS|SSo..",
        "..oBB|BBSSS|SSSBB|MSo..",
        "..oBB|BBBSS|SSBBB|Bo...",
        "...oB|BBBBB|BBBBB|Bo...",
        "...on|BBBBn|BBBBB|o....",
        "....o|nBBBB|BBBno|.....",
        ".....|.oooo|oooo.|....."
      ] }
    }
  },
  "marcus": {
    "colors": {
      "o": "#1a1420", "S": "#e0b090", "G": "#f0c8a8", "s": "#bc8a6a", "d": "#98664c", "p": "#d8927a",
      "E": "#2a1e1c", "e": "#efe8dc", "M": "#8a4a3e", "m": "#7a5c46", "b": "#4a3426", "H": "#6a4e3a",
      "h": "#4a3426", "k": "#9a7658", "B": "#7a5c46", "n": "#4e3828", "L": "#7aa848", "i": "#3e6a2a",
      "R": "#6a2a4a", "q": "#8a3a64", "r": "#4a1a34", "v": "#2a0e1e", "T": "#efe3c2", "t": "#cdbb92",
      "W": "#e4dac4", "w": "#b8ac94", "Z": "#d4a24c", "z": "#9a7030", "J": "#d4a24c", "j": "#9a7030",
      "y": "#9a7030", "F": "#5a3a24", "f": "#7a5a3a"
    },
    "base": "_robe",
    "talk": {"M": "#2a1418", "m": "#5a2a26"},
    "blink": {"E": "#bc8a6a", "e": "#bc8a6a"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookHk|kHkoo|.....",
        "....o|kHkHH|HHkHk|o....",
        "...oH|kHHkH|HkHHk|Ho...",
        "..oLi|LLiLL|LLiLL|iLo..",
        "..oHk|HkSSG|GSSkH|kHo..",
        ".oHHS|bbbSS|SSbbb|SHHo.",
        "oHkHS|eESSS|SSSEe|SHkHo",
        "oHHhS|ssSSS|SSSss|ShHHo",
        ".oHBS|SSSSs|dSSSS|SBHo.",
        ".oBBS|SSSSS|SSSSS|SBBo.",
        ".oBBk|BBBMM|MMBBB|kBBo.",
        ".oBkB|BBBmm|mmBBB|BkBo.",
        "..oBB|nBkBB|BBkBn|BBo..",
        "..oBk|BBBnB|BnBBB|kBo..",
        "...oB|BkBBB|BBBkB|Bo...",
        "....o|BBnBB|BBnBB|o....",
        ".....|ooBBB|BBBoo|.....",
        ".....|..ooo|ooo..|....."
      ] },
      "headSide": { "rows": [
        ".....|.oooo|ooo..|.....",
        "....o|okHkH|HkHoo|.....",
        "...ok|HHkHH|kHHkH|o....",
        "..oHk|HHkHH|kHHHk|Ho...",
        "..oLi|LLiLL|iLLiL|LLo..",
        ".okHk|HHkHH|kHkSG|GSo..",
        ".oHHk|HHkHh|SSSSS|bbSo.",
        ".okHH|khsds|SSSSS|SeESo",
        ".oHkH|hssdd|SSSSS|SssSo",
        "..okH|BssSS|SSSSS|SSdso",
        "..oBB|BsSSS|SSSSS|BBo..",
        "..oBk|BBSSS|SSSBB|BMo..",
        "..oBB|BkBSS|SSBBB|mo...",
        "...oB|kBBBk|BBBkB|o....",
        "....o|BBnBB|kBBno|.....",
        ".....|onBBB|BBno.|.....",
        ".....|.oooo|ooo..|....."
      ] }
    }
  },
  "trump": {
    "colors": {
      "o": "#1a1420", "S": "#ecb48a", "G": "#f8cca6", "s": "#cc946c", "d": "#a8704e", "p": "#e4987c",
      "E": "#2a2430", "e": "#efe8dc", "M": "#a8605a", "m": "#ecb48a", "b": "#d8b070", "H": "#e8c070",
      "h": "#c09a4c", "k": "#f8e0a8", "R": "#1e2a48", "q": "#2e3e64", "r": "#141e36", "v": "#0e1424",
      "T": "#1a2440", "t": "#121a30", "W": "#f2efe6", "K": "#c8283a", "U": "#2e3e64", "L": "#1e2a48",
      "N": "#141e36", "F": "#1a1214", "f": "#2e2428", "A": "#8e1a28"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#cc946c", "e": "#cc946c"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|kkkoo|.....",
        "....o|kkkHH|HHkkk|o....",
        "...ok|HHHHk|kHHHH|ko...",
        "..okH|HHHHH|HHHkk|Hko..",
        "..oHH|HHHHh|hShHH|HHo..",
        ".ohHS|bbbSS|SSbbb|SHho.",
        "osSHS|eESSS|SSSEe|SHSso",
        "osSSS|ssSSS|SSSss|SSSso",
        ".osSS|SSSSs|dSSSS|SSso.",
        ".osSp|SSSSS|SSSSS|pSso.",
        "..osS|SSSMM|MMSSS|Sso..",
        "..osS|SSSmm|mmSSS|Sso..",
        "...os|SSSSS|SSSSS|so...",
        "....o|ossss|sssso|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|kkkoo|.....",
        "....o|kkkHH|HHHkk|o....",
        "...ok|HHHHH|HHHHH|kko..",
        "..okH|HHHHH|HHHHH|HHo..",
        "..oHH|HHHHH|HHhhh|SSSo.",
        ".okHH|HHHHh|SSSSS|bbbo.",
        ".ohHH|Hhsds|SSSSS|SsEo.",
        ".ohhH|hssdd|SSSSS|SSSSo",
        "..ohh|hssSS|SSSSS|SSdo.",
        "...oh|hsSSS|SSSSS|SSo..",
        "...oh|sSSSS|SSSSS|MSo..",
        "...os|SSSSS|SSSSm|So...",
        "....o|sSSSS|SSSSS|o....",
        ".....|ossSS|SSSss|o....",
        ".....|.oooo|ooooo|....."
      ] },
      "collarFront": { "off": [0, 16], "rows": [
        "......|....WK|KW....|......",
        "......|.....K|K.....|......",
        "......|.....K|K.....|......",
        "......|.....K|A.....|......",
        "......|.....K|A.....|......",
        "......|.....K|A.....|......",
        "......|.....A|A.....|......"
      ] },
      "collarSide": { "off": [0, 16], "rows": [
        "......|......|...K..|......",
        "......|......|...K..|......"
      ] }
    }
  },
  "kim": {
    "colors": {
      "o": "#1a1420", "S": "#ecc4a2", "G": "#f8dcc0", "s": "#cc9e80", "d": "#a87a60", "p": "#e8a090",
      "E": "#1e1618", "e": "#efe8dc", "M": "#a05a54", "m": "#ecc4a2", "b": "#1e1a1d", "H": "#1e1a1e",
      "h": "#100c10", "k": "#3e363e", "g": "#c09c86", "R": "#2c3030", "q": "#3e4444", "r": "#1e2222",
      "v": "#121414", "T": "#262a2a", "t": "#1e2222", "W": "#2c3030", "K": "#2c3030", "U": "#5a6060",
      "L": "#2c3030", "N": "#1e2222", "F": "#141012", "f": "#2a2426", "X": "#3e4444"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#cc9e80", "e": "#cc9e80"},
    "parts": {
      "headFront": { "rows": [
        ".....|.oooo|oooo.|.....",
        "....o|okkkk|kkkko|o....",
        "...og|kHHHH|HHHHk|go...",
        "..ogg|HHHHH|HHHHH|ggo..",
        "..ogg|HHHHH|HHHHH|ggo..",
        "..ogg|SSSGG|GGSSS|ggo..",
        ".ogSS|bbbSS|SSbbb|SSgo.",
        "osSSS|eESSS|SSSEe|SSSso",
        "osSSS|ssSSS|SSSss|SSSso",
        ".osSS|SSSSs|dSSSS|SSso.",
        ".osSp|SSSSS|SSSSS|pSso.",
        ".osSS|SSSMM|MMSSS|SSso.",
        "..osS|SSSmm|mmSSS|Sso..",
        "...os|SSSSS|SSSSS|so...",
        "....o|ossss|sssso|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|.oooo|ooo..|.....",
        "....o|okkkk|kkkoo|.....",
        "...ok|kHHHH|HHHHk|o....",
        "...oH|HHHHH|HHHHH|Ho...",
        "..ogg|HHHHH|HHHhS|SSo..",
        "..ogg|gggHH|hSSSG|GSo..",
        ".oggg|ggggh|SSSSS|bbbo.",
        ".oggg|gSsds|SSSSS|SsEo.",
        ".oggg|sssdd|SSSSS|SSSSo",
        "..ogg|sssSS|SSSSS|SSdo.",
        "..oss|sSSSS|SSSSS|SSo..",
        "..osS|SSSSS|SSSSS|MSo..",
        "...os|SSSSS|SSSSm|So...",
        "....o|sSSSS|SSSSS|o....",
        ".....|ossSS|SSSss|o....",
        ".....|.oooo|ooooo|....."
      ] },
      "collarFront": { "off": [0, 16], "rows": [
        "......|....oX|Xo....|......"
      ] }
    }
  },
  "kennedy": {
    "colors": {
      "o": "#1a1420", "S": "#e8b890", "G": "#f6d0ae", "s": "#c8946e", "d": "#a47052", "p": "#e09a84",
      "E": "#2a2430", "e": "#efe8dc", "M": "#8a4a42", "m": "#e8b890", "b": "#5a3a24", "X": "#f4f0e6",
      "H": "#8a5a38", "h": "#5e3c24", "k": "#b07a50", "R": "#384058", "q": "#4a5470", "r": "#283044",
      "v": "#1a2030", "T": "#30384e", "t": "#262c3e", "W": "#f2efe6", "K": "#24283a", "U": "#4a5470",
      "L": "#384058", "N": "#283044", "F": "#1a1214", "f": "#2e2428"
    },
    "base": "_coat",
    "talk": {"M": "#2a1010", "m": "#4a1e1a"},
    "blink": {"E": "#c8946e", "e": "#c8946e"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|kkkoo|.....",
        "....o|kkkkH|Hkkkk|o....",
        "...ok|HHHHH|HHHHh|ko...",
        "..okH|HHHHH|HHHHh|kko..",
        "..oHH|HSSGG|GGHHH|HHo..",
        ".ohHS|bbbSS|SSbbb|SHho.",
        "osSHS|eESSS|SSSEe|SHSso",
        "osSSS|ssSSS|SSSss|SSSso",
        ".osSS|SSSSs|dSSSS|SSso.",
        ".osSp|SSSSS|SSSSS|pSso.",
        "..osS|SSMXX|XXMSS|Sso..",
        "...os|SSSMM|MMSSS|so...",
        "....o|sSSSS|SSSSs|o....",
        ".....|oosss|sssoo|.....",
        ".....|..ooo|ooo..|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|kkkoo|.....",
        "....o|kkHHH|HHkkk|o....",
        "...ok|HHHHH|HHHHH|ko...",
        "..okH|HHHHH|HHHHH|HSSo.",
        "..oHH|HHHHH|HhSSG|GSSo.",
        ".okHH|HHHHh|SSSSS|bbSo.",
        ".okHH|Hhsds|SSSSS|SeESo",
        ".ohHH|hssdd|SSSSS|SSSSo",
        "..ohH|hssSS|SSSSS|SSdso",
        "...oh|hsSSS|SSSSS|SSo..",
        "...oh|sSSSS|SSSSS|MXo..",
        "....o|sSSSS|SSSSM|Mo...",
        ".....|osSSS|SSSSS|So...",
        ".....|.ossS|SSSso|.....",
        ".....|..ooo|oooo.|....."
      ] },
      "collarFront": { "off": [0, 17], "rows": [
        "......|.....K|K.....|......",
        "......|.....K|K.....|......"
      ] }
    }
  },
  "obama": {
    "colors": {
      "o": "#1a1420", "S": "#a87a58", "G": "#bc9070", "s": "#8a5e40", "d": "#6e4630", "p": "#9a6448",
      "E": "#1a1210", "e": "#efe8dc", "M": "#5a2e26", "m": "#a87a58", "b": "#1a1616", "H": "#262224",
      "h": "#6a6468", "k": "#3e3a3c", "R": "#2a3040", "q": "#3a4258", "r": "#1e2230", "v": "#12161e",
      "T": "#2a3040", "t": "#1e2230", "W": "#f2efe6", "K": "#4a6aa8", "U": "#3a4258", "L": "#2a3040",
      "N": "#1e2230", "F": "#1a1214", "f": "#2e2428"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#8a5e40", "e": "#8a5e40"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|kkkoo|.....",
        "....o|kHHHH|HHHHk|o....",
        "...ok|HHHHH|HHHHH|ko...",
        "..oHH|HHHHH|HHHHH|HHo..",
        "..ohS|SSSGG|GGSSS|Sho..",
        ".ohSS|bbbSS|SSbbb|SSho.",
        "oSoSS|eESSS|SSSEe|SSoSo",
        "oSoSS|ssSSS|SSSss|SSoSo",
        ".osSS|SSSSs|dSSSS|SSso.",
        ".osSp|SSSSS|SSSSS|pSso.",
        "..osS|SSSMM|MMSSS|Sso..",
        "..osS|SSSmm|mmSSS|Sso..",
        "...os|SSSSS|SSSSS|so...",
        "....o|ossss|sssso|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkH|HHHoo|.....",
        "....o|kkHHH|HHHHH|o....",
        "...ok|HHHHH|HHHHH|So...",
        "..okH|HHHHH|HHHhS|SSSo.",
        "..oHH|HHHHH|HhhSG|GSSo.",
        ".okHH|HHHHh|SSSSS|bbSo.",
        ".okHH|Hhsds|SSSSS|SeEo.",
        ".ohHH|hssdd|SSSSS|SSSSo",
        "..ohH|hssSS|SSSSS|SSdo.",
        "...oh|hsSSS|SSSSS|SSo..",
        "...oh|sSSSS|SSSSS|Mo...",
        "....o|sSSSS|SSSSm|So...",
        ".....|osSSS|SSSSS|o....",
        ".....|.ossS|SSSso|.....",
        ".....|..ooo|oooo.|....."
      ] }
    }
  },
  "eisenhower": {
    "colors": {
      "o": "#1a1420", "S": "#ecc0a0", "G": "#f8d8bc", "s": "#cc9c7e", "d": "#a87a60", "p": "#e89c88",
      "E": "#3a4a6a", "e": "#efe8dc", "M": "#8a4a42", "m": "#ecc0a0", "b": "#c8b898", "X": "#f4f0e6",
      "H": "#d8c8a8", "h": "#b0a080", "k": "#ece0c8", "R": "#5a5a3c", "q": "#6e6e4a", "r": "#46462e",
      "v": "#2e2e1e", "T": "#5a5a3c", "t": "#46462e", "W": "#c8b890", "K": "#8a7a50", "U": "#c8a040",
      "L": "#5a5a3c", "N": "#46462e", "F": "#1a1214", "f": "#2e2428"
    },
    "base": "_coat",
    "talk": {"M": "#2a1010", "m": "#4a1e1a"},
    "blink": {"E": "#cc9c7e", "e": "#cc9c7e"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ooSSG|GSSoo|.....",
        "....o|SSSGG|GGSSS|o....",
        "...os|SSSGG|GGSSS|so...",
        "..osS|SSSSS|SSSSS|Sso..",
        "..oSS|SSSSS|SSSSS|SSo..",
        ".ohSS|bbbSS|SSbbb|SSho.",
        "ohHSS|eESSS|SSSEe|SSHho",
        "ohHSS|ssSSS|SSSss|SSHho",
        ".osSS|SSSSs|dSSSS|SSso.",
        ".osSp|SSSSS|SSSSS|pSso.",
        "..osS|MXXXX|XXXXM|Sso..",
        "..osS|Smmmm|mmmmS|Sso..",
        "...os|SSSSS|SSSSS|so...",
        "....o|ossss|sssso|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ooSSS|SGGoo|.....",
        "....o|sSSSS|SSGGG|o....",
        "...os|SSSSS|SSSSG|So...",
        "..osS|SSSSS|SSSSS|SSSo.",
        "..ohS|SSSSS|SSSSG|GSSo.",
        ".ohHH|SSSSS|SSSSS|bbSo.",
        ".okHH|Hhsds|SSSSS|SeEo.",
        ".ohHH|hssdd|SSSSS|SSSSo",
        "..ohH|hssSS|SSSSS|SSdso",
        "...oh|hsSSS|SSSSS|SSo..",
        "...oh|sSSSS|SSSSS|MXo..",
        "....o|sSSSS|SSSSm|So...",
        ".....|osSSS|SSSSS|So...",
        ".....|.ossS|SSSso|.....",
        ".....|..ooo|oooo.|....."
      ] }
    }
  },
  "putin": {
    "colors": {
      "o": "#1a1420", "S": "#f0ccb0", "G": "#fce0c8", "s": "#d0a890", "d": "#ac8470", "p": "#eaa898",
      "E": "#4a5a6a", "e": "#efe8dc", "M": "#a06058", "m": "#f0ccb0", "b": "#b89c80", "H": "#b8a080",
      "h": "#9a8468", "k": "#d0bc9c", "R": "#262a34", "q": "#363c4a", "r": "#1a1e26", "v": "#101218",
      "T": "#262a34", "t": "#1a1e26", "W": "#e8ecf0", "K": "#7a2a3a", "U": "#363c4a", "L": "#262a34",
      "N": "#1a1e26", "F": "#1a1214", "f": "#2e2428"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#d0a890", "e": "#d0a890"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|kkkoo|.....",
        "....o|kkHHH|HHHkk|o....",
        "...ok|HHSSS|SSSHH|ko...",
        "..ohH|SSSSS|SSSSS|Hho..",
        "..oSS|SSSGG|GGSSS|SSo..",
        ".osSS|bbbSS|SSbbb|SSso.",
        "osSSS|eESSS|SSSEe|SSSso",
        "osSSS|ssSSS|SSSss|SSSso",
        ".osSS|SSSSs|dSSSS|SSso.",
        ".osSS|SSSSS|SSSSS|SSso.",
        "..osS|SSSMM|MMSSS|Sso..",
        "..osS|SSSmm|mmSSS|Sso..",
        "...os|SSSSS|SSSSS|so...",
        "....o|ossss|sssso|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|kSSoo|.....",
        "....o|kkHHH|SSSSS|o....",
        "...ok|HHHHS|SSSSS|So...",
        "..okH|HHHHh|SSSSS|So...",
        "..oHH|HHHHh|SSSSG|GSSo.",
        ".okHH|HHHHh|SSSSS|bbbo.",
        ".okHH|Hhsds|SSSSS|SsEo.",
        ".ohHH|hssdd|SSSSS|SSSSo",
        "..ohH|hssSS|SSSSS|SSdo.",
        "...oh|hsSSS|SSSSS|SSo..",
        "...oh|sSSSS|SSSSS|Mo...",
        "....o|sSSSS|SSSSm|So...",
        ".....|osSSS|SSSSS|o....",
        ".....|.ossS|SSSso|.....",
        ".....|..ooo|oooo.|....."
      ] }
    }
  },
  "gorbachev": {
    "colors": {
      "o": "#1a1420", "S": "#ecc4a4", "G": "#f8dcc0", "s": "#cca084", "d": "#a87a62", "p": "#e8a08e",
      "E": "#4a3a30", "e": "#efe8dc", "M": "#9a5a50", "m": "#ecc4a4", "b": "#4a3e3a", "x": "#b8606a",
      "H": "#c8c0b8", "h": "#a09890", "k": "#e0dad4", "R": "#3a3e48", "q": "#4a505c", "r": "#2c3038",
      "v": "#1c1e24", "T": "#3a3e48", "t": "#2c3038", "W": "#f2efe6", "K": "#8a3a40", "U": "#4a505c",
      "L": "#3a3e48", "N": "#2c3038", "F": "#1a1214", "f": "#2e2428"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#cca084", "e": "#cca084"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ooSSG|GSSoo|.....",
        "....o|SSSGG|GGSSS|o....",
        "...oS|SSSSG|GSxxS|So...",
        "..osS|SSSSS|Sxxxx|Sso..",
        "..oSS|SSSSS|SSxxx|SSo..",
        ".ohSS|bbbSS|SSbbb|SSho.",
        "ohHSS|eESSS|SSSEe|SSHho",
        "ohHSS|ssSSS|SSSss|SSHho",
        ".osSS|SSSSs|dSSSS|SSso.",
        ".osSp|SSSSS|SSSSS|pSso.",
        "..osS|SSSMM|MMSSS|Sso..",
        "..osS|SSSmm|mmSSS|Sso..",
        "...os|SSSSS|SSSSS|so...",
        "....o|ossss|sssso|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ooSSx|xGGoo|.....",
        "....o|sSSxx|xxGGG|o....",
        "...os|SSSSx|xSSSG|So...",
        "..osS|SSSSS|SSSSS|SSSo.",
        "..ohS|SSSSS|SSSSG|GSSo.",
        ".ohHH|SSSSS|SSSSS|bbSo.",
        ".okHH|Hhsds|SSSSS|eESo.",
        ".ohHH|hssdd|SSSSS|SSSSo",
        "..ohH|hssSS|SSSSS|SSdso",
        "...oh|hsSSS|SSSSS|SSo..",
        "...oh|sSSSS|SSSSS|MSo..",
        "....o|sSSSS|SSSSm|So...",
        ".....|osSSS|SSSSS|o....",
        ".....|.ossS|SSSss|o....",
        ".....|..ooo|ooooo|....."
      ] }
    }
  },
  "kissinger": {
    "colors": {
      "o": "#1a1420", "S": "#e8bc9c", "G": "#f6d4b8", "s": "#c89a7c", "d": "#a47860", "p": "#e0a08c",
      "E": "#2a2024", "e": "#efe8dc", "M": "#8a4a44", "m": "#e8bc9c", "b": "#3a3436", "g": "#141214",
      "H": "#5a5450", "h": "#3e3a38", "k": "#7a7470", "R": "#2e323c", "q": "#3e4450", "r": "#22262e",
      "v": "#14161c", "T": "#2e323c", "t": "#22262e", "W": "#f2efe6", "K": "#5a3a3a", "U": "#3e4450",
      "L": "#2e323c", "N": "#22262e", "F": "#1a1214", "f": "#2e2428"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#c89a7c", "e": "#c89a7c"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|kkkoo|.....",
        "....o|kHkHH|HHkHk|o....",
        "...ok|HHkHH|HHkHH|ko...",
        "..okH|HHHHH|HHHHH|Hko..",
        "..oHH|SSSGG|GGSSS|HHo..",
        ".ohgg|ggggg|ggggg|ggho.",
        "osSgS|eESgS|SgSEe|SgSso",
        "osSgg|ggggS|Sgggg|ggSso",
        ".osSS|SSSSs|dSSSS|SSso.",
        ".osSS|SSSSS|SSSSS|SSso.",
        ".osSS|SSSMM|MMSSS|SSso.",
        ".osSS|SSSmm|mmSSS|SSso.",
        "..osS|SSSSS|SSSSS|Sso..",
        "...oo|sssss|sssss|oo...",
        ".....|ooooo|ooooo|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkH|HHHoo|.....",
        "....o|kkHkH|HHHHH|o....",
        "...ok|HHHHH|kHHHH|So...",
        "..okH|HHHHH|HHHhS|SSo..",
        "..oHH|HHHHH|HhSSG|GSSo.",
        ".okHH|HHHHh|SSSSS|gggo.",
        ".okHH|Hhsds|ggggg|geESo",
        ".ohHH|hssdd|SSSSS|gggSo",
        "..ohH|hssSS|SSSSS|SSdso",
        "...oh|hsSSS|SSSSS|SSo..",
        "...oh|sSSSS|SSSSS|MSo..",
        "....o|sSSSS|SSSSm|So...",
        ".....|osSSS|SSSSS|o....",
        ".....|.ossS|SSSss|o....",
        ".....|..ooo|ooooo|....."
      ] }
    }
  },
  "napoleon": {
    "colors": {
      "o": "#1a1420", "S": "#ecc8a8", "G": "#f8dcc4", "s": "#cca48a", "d": "#a8806a", "p": "#e8a494",
      "E": "#3a3030", "e": "#efe8dc", "M": "#9a5a52", "m": "#ecc8a8", "b": "#3a2a22", "H": "#3a2a22",
      "h": "#24180f", "k": "#5a4434", "A": "#1a1a22", "a": "#3a3a48", "c": "#d0a840", "C": "#c03030",
      "I": "#f0ece4", "Q": "#3050a0", "R": "#2a3470", "q": "#3a4690", "r": "#1e2654", "v": "#121838",
      "T": "#2a3470", "t": "#1e2654", "W": "#f0ece4", "K": "#f0ece4", "U": "#d0a840", "L": "#e8e4d8",
      "N": "#c8c4b8", "F": "#1a1214", "f": "#2e2428"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#cca48a", "e": "#cca48a"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ooAAC|CAAoo|.....",
        "...oo|AAAAI|IAAAA|oo...",
        "ooAAA|AAAAQ|QAAAA|AAAoo",
        "occcc|ccccc|ccccc|cccco",
        "..ohH|HHSSS|SHHHH|Hho..",
        ".ohHS|bbbSS|SSbbb|SHho.",
        "ohHSS|eESSS|SSSEe|SSHho",
        "osSSS|ssSSS|SSSss|SSSso",
        ".osSS|SSSSs|dSSSS|SSso.",
        ".osSp|SSSSS|SSSSS|pSso.",
        "..osS|SSSMM|MMSSS|Sso..",
        "..osS|SSSmm|mmSSS|Sso..",
        "...os|SSSSS|SSSSS|so...",
        "....o|ossss|sssso|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|ooooo|ooo..|.....",
        "....o|AAAAa|AAAAo|.....",
        "...oA|AAAAA|AAAAA|o....",
        "..oAA|AAAAA|AAAAA|Aoo..",
        ".occc|ccccc|ccccc|cccco",
        "..oHH|HHHHH|HhSSG|GSSo.",
        ".okHH|HHHHh|SSSSS|bbSo.",
        ".okHH|Hhsds|SSSSS|SeESo",
        ".ohHH|hssdd|SSSSS|SSSSo",
        "..ohH|hssSS|SSSSS|SSdso",
        "...oh|hsSSS|SSSSS|SSo..",
        "...oh|sSSSS|SSSSS|Mo...",
        "....o|sSSSS|SSSSm|So...",
        ".....|osSSS|SSSSS|So...",
        ".....|.ossS|SSSso|.....",
        ".....|..ooo|oooo.|....."
      ] }
    }
  },
  "franklin": {
    "colors": {
      "o": "#1a1420", "S": "#ecbc98", "G": "#f8d4b4", "s": "#cc9a7a", "d": "#a87860", "p": "#e89a86",
      "E": "#3a3a4a", "e": "#efe8dc", "M": "#9a5a52", "m": "#ecbc98", "b": "#b0a898", "g": "#7a6a50",
      "H": "#d8d0c4", "h": "#b0a898", "k": "#ece6dc", "R": "#6a4a3a", "q": "#7e5c4a", "r": "#523828",
      "v": "#3a281c", "T": "#6a4a3a", "t": "#523828", "W": "#ece6d8", "K": "#ece6d8", "U": "#a88a5a",
      "L": "#6a4a3a", "N": "#523828", "F": "#1a1214", "f": "#2e2428"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#cc9a7a", "e": "#cc9a7a"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ooSSG|GSSoo|.....",
        "....o|SSSGG|GGSSS|o....",
        "...os|SSSSG|GSSSS|so...",
        "..okS|SSSSS|SSSSS|Sko..",
        ".okHS|SSSGG|GGSSS|SHko.",
        "okHHS|bbbSS|SSbbb|SHHko",
        "oHHSg|eEgSS|SSgEe|gSHHo",
        "oHHhS|ggSSS|SSSgg|ShHHo",
        "oHHos|SSSSs|dSSSS|soHHo",
        "oHHos|SpSSS|SSSpS|soHHo",
        "ohHHo|sSSMM|MMSSs|oHHho",
        "ohHHo|sSSmm|mmSSs|oHHho",
        ".ohHH|osSSS|SSSso|HHho.",
        "..ohh|oosss|sssoo|hho..",
        "...oo|ooooo|ooooo|oo..."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ooSSS|SGGoo|.....",
        "....o|sSSSS|SSGGG|o....",
        "...ok|SSSSS|SSSSG|So...",
        "..okH|HSSSS|SSSSS|SSo..",
        ".okHH|HHSSS|SSSSG|GSSo.",
        ".oHHH|HHhSS|SSSSS|bbSo.",
        "okHHH|Hhsds|SSSSS|geEo.",
        "oHHHH|hssdd|SSSSS|SSSSo",
        "oHHHH|hssSS|SSSSS|SSdso",
        "oHHHH|hsSSS|SSSSS|SSo..",
        ".oHHh|hsSSS|SSSSS|MSo..",
        ".oHHh|osSSS|SSSSm|So...",
        "..ohh|oosSS|SSSSS|o....",
        "...oo|oooss|SSSss|o....",
        ".....|..ooo|ooooo|....."
      ] }
    }
  },
  "nietzsche": {
    "colors": {
      "o": "#1a1420", "S": "#e8c0a0", "G": "#f6d6ba", "s": "#c89c80", "d": "#a47a62", "p": "#e0a08c",
      "E": "#2a2020", "e": "#efe8dc", "M": "#7a3a34", "m": "#e8c0a0", "b": "#3e2a1e", "H": "#5a4030",
      "h": "#3e2a1e", "k": "#7a5a42", "B": "#5a3a24", "n": "#3e2616", "R": "#2e2a2e", "q": "#403a40",
      "r": "#201c20", "v": "#141214", "T": "#2e2a2e", "t": "#201c20", "W": "#ece8de", "K": "#1e1a1e",
      "U": "#403a40", "L": "#2e2a2e", "N": "#201c20", "F": "#1a1214", "f": "#2e2428"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#c89c80", "e": "#c89c80"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|kkkoo|.....",
        "....o|kHHHH|HHHHk|o....",
        "...ok|HkHHH|HHHkH|ko...",
        "..okH|HHHHH|HHHHH|Hko..",
        "..oHH|HSSGG|GGSSH|HHo..",
        ".ohHb|bbbSS|SSbbb|bHho.",
        "osSHS|eESSS|SSSEe|SHSso",
        "osSSS|ssSSS|SSSss|SSSso",
        ".osSS|SSSSs|dSSSS|SSso.",
        ".osSS|nBBBB|BBBBn|SSso.",
        "..oBB|BBBBB|BBBBB|BBo..",
        "..onB|SSSMM|MMSSS|Bno..",
        "..osS|SSSmm|mmSSS|Sso..",
        "...os|SSSSS|SSSSS|so...",
        "....o|ossss|sssso|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkH|HHHoo|.....",
        "....o|kkHHH|HHHHH|o....",
        "...ok|HHHHH|HHHHH|So...",
        "..okH|HHHHH|HHHhS|SSSo.",
        "..oHH|HHHHH|HhSSG|GSSo.",
        ".okHH|HHHHh|SSSSb|bbSSo",
        ".okHH|Hhsds|SSSSS|SeESo",
        ".ohHH|hssdd|SSSSS|SSSSo",
        "..ohH|hssSS|SSSSS|SSdso",
        "...oh|hsSSS|SSSSB|BBo..",
        "...oh|sSSSS|SSSBB|nSo..",
        "....o|sSSSS|SSSSm|So...",
        ".....|osSSS|SSSSS|o....",
        ".....|.ossS|SSSso|.....",
        ".....|..ooo|oooo.|....."
      ] }
    }
  },
  "marx": {
    "colors": {
      "o": "#1a1420", "S": "#e8bc9c", "G": "#f6d4b8", "s": "#c89a7c", "d": "#a47860", "p": "#e0a08c",
      "E": "#2a2020", "e": "#efe8dc", "M": "#6a3a34", "m": "#8a8680", "b": "#5a5652", "H": "#b0aca4",
      "h": "#7a7670", "k": "#dcd8d0", "B": "#a8a49c", "n": "#5e5a56", "R": "#2a2a2e", "q": "#3a3a40",
      "r": "#1e1e22", "v": "#121214", "T": "#2a2a2e", "t": "#1e1e22", "W": "#ece8de", "K": "#1e1e22",
      "U": "#3a3a40", "L": "#2a2a2e", "N": "#1e1e22", "F": "#1a1214", "f": "#2e2428"
    },
    "base": "_coat",
    "talk": {"M": "#2a1418", "m": "#5a2a26"},
    "blink": {"E": "#c89a7c", "e": "#c89a7c"},
    "parts": {
      "headFront": { "rows": [
        ".....|ooooo|ooooo|.....",
        "...oo|kkkkk|kkkkk|oo...",
        "..okk|HHkHH|HHkHH|kko..",
        ".okHH|HHHHH|HHHHH|HHko.",
        "okHHH|HkHHH|HHHkH|HHHko",
        "oHkHH|SSSGG|GGSSS|HHkHo",
        "oHHhS|bbbSS|SSbbb|ShHHo",
        "oHHSS|eESSS|SSSEe|SSHHo",
        "oHHSS|ssSSS|SSSss|SSHHo",
        "oHBSS|SSSSs|dSSSS|SSBHo",
        "oBkBB|nBBBB|BBBBn|BBkBo",
        "oBBBB|BBBMM|MMBBB|BBBBo",
        "oBBkB|BBBmm|mmBBB|BkBBo",
        ".oBBB|kBBBB|BBBBk|BBBo.",
        ".oBBn|BBkBB|BBkBB|nBBo.",
        "..oBB|BBnBB|BBnBB|BBo..",
        "...oB|BkBBB|BBBkB|Bo...",
        "....o|BBBBB|BBBBB|o....",
        ".....|ooooo|ooooo|....."
      ] },
      "headSide": { "rows": [
        ".....|.oooo|ooo..|.....",
        "....o|okkkk|kkkoo|.....",
        "...ok|HkHHk|HHkHk|o....",
        "..okH|HkHHk|HHHkH|Ho...",
        ".okHH|HkHHH|kHHHH|SSSo.",
        ".oHkH|HkHHk|HhSSG|GSo..",
        "okHHk|HHkHh|SSSSS|bbSo.",
        "oHHkH|Hhsds|SSSSS|SeESo",
        "okHHk|Hhssd|dSSSS|SSSSo",
        ".oHkH|BssSS|SSSSS|SSdso",
        "..oBB|BsSSS|SSSSS|BBo..",
        "..oBk|BBSSS|SSSBB|BMo..",
        "..oBB|BkBSS|SSBBB|mo...",
        "...oB|kBBBk|BBBkB|o....",
        "....o|BBnBB|kBBno|.....",
        ".....|onBBB|BBno.|.....",
        ".....|.oooo|ooo..|....."
      ] }
    }
  },
  "einstein": {
    "colors": {
      "o": "#1a1420", "S": "#e8bc98", "G": "#f6d4b4", "s": "#c89a7a", "d": "#a47860", "p": "#e0a08a",
      "E": "#3a2a24", "e": "#efe8dc", "M": "#8a4a44", "m": "#e8bc98", "b": "#c8c4be", "H": "#e8e4e0",
      "h": "#bcb8b2", "k": "#fbfaf8", "B": "#c8c4be", "n": "#a09c96", "R": "#7a7468", "q": "#8e887a",
      "r": "#625c52", "v": "#48443c", "T": "#7a7468", "t": "#625c52", "W": "#e8e4dc", "K": "#e8e4dc",
      "U": "#4a463e", "L": "#5a5650", "N": "#46423c", "F": "#1a1214", "f": "#2e2428"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#c89a7a", "e": "#c89a7a"},
    "parts": {
      "headFront": { "rows": [
        "...oo|.oooo|oooo.|oo...",
        "..okk|okkkk|kkkko|kko..",
        ".okHk|kHHkH|HkHHk|kHko.",
        "okHHk|HHHHk|kHHHH|kHHko",
        "okHkH|HHSSS|SSSHH|HkHko",
        "oHkHH|SSSGG|GGSSS|HHkHo",
        "okHHS|bbbSS|SSbbb|SHHko",
        "oHHSS|eESSS|SSSEe|SSHHo",
        "okHSS|ssSSS|SSSss|SSHko",
        ".oHsS|SSSSs|dSSSS|SsHo.",
        ".osSn|BBBBB|BBBBB|nSso.",
        "..osS|SSSMM|MMSSS|Sso..",
        "..osS|SSSmm|mmSSS|Sso..",
        "...os|SSSSS|SSSSS|so...",
        "....o|ossss|sssso|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        "....o|.oooo|oo.o.|.....",
        "...ok|okkkk|kkoko|.....",
        "..okH|kHHHH|HHHkH|o....",
        ".okHH|HHHHH|HHHHk|So...",
        "okHHk|HHHHH|HHHhS|So...",
        "oHHkH|HHHHH|HhSSG|GSSo.",
        "okHHH|kHHHh|SSSSS|bbSo.",
        ".oHkH|Hhsds|SSSSS|SeESo",
        ".okHH|hssdd|SSSSS|SssSo",
        "..ohH|hssSS|SSSSS|SSdso",
        "...oh|hsSSS|SSSSn|BBo..",
        "...oh|sSSSS|SSSSS|MSo..",
        "....o|sSSSS|SSSSm|So...",
        ".....|osSSS|SSSSS|o....",
        ".....|.ossS|SSSso|.....",
        ".....|..ooo|oooo.|....."
      ] }
    }
  },
  "malthus": {
    "colors": {
      "o": "#1a1420", "S": "#f0c8ac", "G": "#fcdcc4", "s": "#d0a68c", "d": "#ac8270", "p": "#eca496",
      "E": "#4a5a6a", "e": "#efe8dc", "M": "#a0605a", "m": "#f0c8ac", "b": "#8a7a68", "H": "#c8bca8",
      "h": "#a89c88", "k": "#e4dccc", "R": "#2a2a30", "q": "#3a3a44", "r": "#1e1e24", "v": "#121216",
      "T": "#2a2a30", "t": "#1e1e24", "W": "#f0ece4", "K": "#f0ece4", "U": "#3a3a44", "L": "#2a2a30",
      "N": "#1e1e24", "F": "#1a1214", "f": "#2e2428"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#d0a68c", "e": "#d0a68c"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookHk|kHkoo|.....",
        "....o|kHkHH|HHkHk|o....",
        "...ok|HHkHk|kHkHH|ko...",
        "..okH|kHHkH|HkHHk|Hko..",
        "..oHk|HSSGG|GGSSH|kHo..",
        ".ohHS|bbbSS|SSbbb|SHho.",
        "ohHSS|eESSS|SSSEe|SSHho",
        "ohHSS|ssSSS|SSSss|SSHho",
        ".osSS|SSSSs|dSSSS|SSso.",
        ".osSp|SSSSS|SSSSS|pSso.",
        "..osS|SSSMM|MMSSS|Sso..",
        "..osS|SSSmm|mmSSS|Sso..",
        "...os|SSSSS|SSSSS|so...",
        "....o|ossss|sssso|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkH|kHHoo|.....",
        "....o|kHkHH|kHHHH|o....",
        "...ok|kHHkH|HHHHH|So...",
        "..okH|kHHHH|HHHhS|SSSo.",
        "..oHH|HHHHH|HhSSG|GSSo.",
        ".okHH|HHHHh|SSSSS|bbSo.",
        ".okHH|Hhsds|SSSSS|SeESo",
        ".ohHH|hssdd|SSSSS|SSSSo",
        "..ohH|hssSS|SSSSS|SSdso",
        "...oh|hsSSS|SSSSS|SSo..",
        "...oh|sSSSS|SSSSS|Mo...",
        "....o|sSSSS|SSSSm|o....",
        ".....|osSSS|SSSSS|o....",
        ".....|.ossS|SSSso|.....",
        ".....|..ooo|oooo.|....."
      ] }
    }
  },
  "borlaug": {
    "colors": {
      "o": "#1a1420", "S": "#e0a882", "G": "#f0c09c", "s": "#c08862", "d": "#9c6848", "p": "#d88c74",
      "E": "#3a4a5a", "e": "#efe8dc", "M": "#8a4a40", "m": "#e0a882", "b": "#a8a49c", "H": "#c8c4bc",
      "h": "#a8a49c", "k": "#e0dcd4", "c": "#6a7a52", "C": "#4a5638", "R": "#b8a878", "q": "#ccbc8c",
      "r": "#9a8a5e", "v": "#7a6c46", "T": "#b8a878", "t": "#9a8a5e", "W": "#b8a878", "K": "#d89a78",
      "U": "#8a7a52", "L": "#5a5a4a", "N": "#46463a", "F": "#5a3a24", "f": "#7a5a3a"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#c08862", "e": "#c08862"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ooccc|cccoo|.....",
        "....o|ccccc|ccccc|o....",
        "...oc|ccccc|ccccc|co...",
        "..oCC|CCCCC|CCCCC|CCo..",
        "..ohS|SSSSS|SSSSS|Sho..",
        ".ohSS|bbbSS|SSbbb|SSho.",
        "osSSS|eESSS|SSSEe|SSSso",
        "osSSS|ssSSS|SSSss|SSSso",
        ".osSS|SSSSs|dSSSS|SSso.",
        ".osSp|SSSSS|SSSSS|pSso.",
        "..osS|SSSMM|MMSSS|Sso..",
        "..osS|SSSmm|mmSSS|Sso..",
        "...os|SSSSS|SSSSS|so...",
        "....o|ossss|sssso|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ooccc|cccoo|.....",
        "....o|ccccc|cccco|.....",
        "...oc|ccccc|ccccc|oo...",
        "..occ|ccccc|cccCC|CCCo.",
        "..ohh|hHHhh|SSSSG|GSSo.",
        ".okHH|HHHHh|SSSSS|bbbSo",
        ".okHH|Hhsds|SSSSS|SsESo",
        ".ohHH|hssdd|SSSSS|SSSSo",
        "..ohH|hssSS|SSSSS|SSdso",
        "...oh|hsSSS|SSSSS|SSo..",
        "...oh|sSSSS|SSSSS|MSo..",
        "....o|sSSSS|SSSSm|So...",
        ".....|osSSS|SSSSS|So...",
        ".....|.ossS|SSSso|.....",
        ".....|..ooo|oooo.|....."
      ] }
    }
  },
  "thunberg": {
    "colors": {
      "o": "#1a1420", "S": "#f0c8a8", "G": "#fcdcc4", "s": "#d4a88a", "d": "#b08468", "p": "#eca494",
      "E": "#4a5a3a", "e": "#efe8dc", "M": "#c07068", "m": "#f0c8a8", "b": "#6a4228", "x": "#3a5a7a",
      "H": "#8a5a38", "h": "#6a4228", "k": "#a87a50", "R": "#3a5a7a", "q": "#4a6e90", "r": "#2a4660",
      "v": "#1a3044", "T": "#3a5a7a", "t": "#2a4660", "W": "#3a5a7a", "K": "#3a5a7a", "U": "#3a5a7a",
      "L": "#3a4a6a", "N": "#2a3850", "F": "#3a3a3a", "f": "#5a5a5a"
    },
    "base": "_coat",
    "talk": {"M": "#5a2a26", "m": "#7a3a34"},
    "blink": {"E": "#d4a88a", "e": "#d4a88a"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkh|hkkoo|.....",
        "....o|kHHHh|hHHHk|o....",
        "...ok|HHHHh|hHHHH|ko...",
        "..okH|HHHSS|SSHHH|Hko..",
        "..oHH|HSSSG|GSSSH|HHo..",
        ".oHHS|bbbSS|SSbbb|SHHo.",
        "oHHSS|eESSS|SSSEe|SSHHo",
        "oHHSS|ssSSS|SSSss|SSHHo",
        "oHHsS|SSSSS|dSSSS|SsHHo",
        "oHHos|SpSSS|SSSpS|soHHo",
        "oHHho|sSSMM|MMSSs|ohHHo",
        "oHHho|sSSmm|mmSSs|ohHHo",
        "ohHHh|osSSS|SSSso|hHHho",
        ".ohHh|oosss|sssoo|hHho.",
        "..ohh|ooooo|ooooo|hho.."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkH|HHHoo|.....",
        "....o|kkHHH|HHHHH|o....",
        "...ok|HHHHH|HHHHH|So...",
        "..okH|HHHHH|HHHhS|SSSo.",
        "..oHH|HHHHH|HhSSG|GSSo.",
        ".okHH|HHHHh|SSSSS|bbSo.",
        ".okHH|Hhsds|SSSSS|SeEo.",
        ".ohHH|hssdd|SSSSS|SSSSo",
        "..ohH|hssSS|SSSSS|SSdo.",
        "..oHH|hsSSS|SSSSS|SSo..",
        "..oHH|hsSSS|SSSSS|MSo..",
        "..oHh|hosSS|SSSSm|o....",
        "..oHH|hoosS|SSSSS|o....",
        "..ohh|hooss|SSSso|.....",
        "...oo|o.ooo|oooo.|....."
      ] },
      "collarFront": { "off": [0, 16], "rows": [
        "...HH.|......|......|.HH...",
        "...hH.|......|......|.Hh...",
        "...HH.|......|......|.HH...",
        "...Hh.|......|......|.hH...",
        "...HH.|......|......|.HH...",
        "...xx.|......|......|.xx...",
        "...HH.|......|......|.HH...",
        "...oo.|......|......|.oo..."
      ] },
      "collarSide": { "off": [0, 16], "rows": [
        ".....H|H.....|......|......",
        ".....h|H.....|......|......",
        ".....H|H.....|......|......",
        ".....H|h.....|......|......",
        ".....x|x.....|......|......",
        ".....o|o.....|......|......"
      ] }
    }
  },
  "curie": {
    "colors": {
      "o": "#1a1420", "S": "#ecc8ac", "G": "#f8dcc4", "s": "#cca48a", "d": "#a8806a", "p": "#e4a494",
      "E": "#4a4a5a", "e": "#efe8dc", "M": "#a0605a", "m": "#ecc8ac", "b": "#6a5c4e", "H": "#8a7a6a",
      "h": "#6a5c4e", "k": "#a89888", "R": "#24222a", "q": "#34323c", "r": "#1a1820", "v": "#101014",
      "T": "#2c2a34", "t": "#1a1820", "W": "#24222a", "w": "#1a1820", "Z": "#34323c", "z": "#1a1820",
      "J": "#24222a", "j": "#24222a", "y": "#24222a", "F": "#1a1214", "f": "#2e2428"
    },
    "base": "_robe",
    "talk": {"M": "#5a2a26", "m": "#7a3a34"},
    "blink": {"E": "#cca48a", "e": "#cca48a"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkh|hkkoo|.....",
        "....o|kHHHh|hHHHk|o....",
        "...ok|HHHHh|hHHHH|ko...",
        "..okH|HHHSS|SSHHH|Hko..",
        "..oHH|HSSSG|GSSSH|HHo..",
        ".oHHS|bbbSS|SSbbb|SHHo.",
        "ohHSS|eESSS|SSSEe|SSHho",
        "osSSS|ssSSS|SSSss|SSSso",
        ".osSS|SSSSs|dSSSS|SSso.",
        ".osSS|SSSSS|SSSSS|SSso.",
        "..osS|SSSMM|MMSSS|Sso..",
        "..osS|SSSmm|mmSSS|Sso..",
        "...os|SSSSS|SSSSS|so...",
        "....o|ossss|sssso|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkH|HHHoo|.....",
        "....o|kkHHH|HHHHH|o....",
        "...ok|HHHHH|HHHHH|So...",
        ".ookH|HHHHH|HHHhS|SSSo.",
        "okHkH|HHHHH|HhSSG|GSSo.",
        "oHHHH|HHHHh|SSSSS|bbSo.",
        "ohHHH|Hhsds|SSSSS|SeEo.",
        ".ooHH|hssdd|SSSSS|SssSo",
        "..ohH|hssSS|SSSSS|SSdo.",
        "...oh|hsSSS|SSSSS|SSo..",
        "...oh|sSSSS|SSSSS|Mo...",
        "....o|sSSSS|SSSSm|So...",
        ".....|osSSS|SSSSS|o....",
        ".....|.ossS|SSSso|.....",
        ".....|..ooo|oooo.|....."
      ] }
    }
  },
  "tolstoy": {
    "colors": {
      "o": "#1a1420", "S": "#e4b494", "G": "#f2ccb0", "s": "#c49476", "d": "#a0725a", "p": "#dc9a86",
      "E": "#3a4048", "e": "#efe8dc", "M": "#8a4a44", "m": "#d8d4cc", "b": "#e8e4dc", "H": "#dcd8d0",
      "h": "#b0aca4", "k": "#f6f4f0", "B": "#e8e6e0", "n": "#b8b4ac", "R": "#d0c8b8", "q": "#e0d8c8",
      "r": "#b0a898", "v": "#8a8274", "T": "#d0c8b8", "t": "#b0a898", "W": "#d8d0c0", "w": "#b0a898",
      "Z": "#6a5a4a", "z": "#4a3e32", "J": "#7a6a58", "j": "#5a4a3a", "y": "#4a3e32", "F": "#5a4030",
      "f": "#7a5a40"
    },
    "base": "_robe",
    "talk": {"M": "#2a1418", "m": "#5a2a26"},
    "blink": {"E": "#c49476", "e": "#c49476"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|kkkoo|.....",
        "....o|kHHSG|GSHHk|o....",
        "...ok|HSSSG|GSSSH|ko...",
        "..okH|SSSSS|SSSSS|Hko..",
        "..oHH|SSSGG|GGSSS|HHo..",
        ".oHHb|bbbSS|SSbbb|bHHo.",
        "oHHSS|eESSS|SSSEe|SSHHo",
        "oHHSS|ssSSS|SSSss|SSHHo",
        "oHBSS|SSSSs|dSSSS|SSBHo",
        "oBBSB|nBBBB|BBBBn|BSBBo",
        "oBBBB|BBBMM|MMBBB|BBBBo",
        "oBkBB|BBBmm|mmBBB|BBkBo",
        ".oBBB|BkBBB|BBBkB|BBBo.",
        ".oBBn|BBBBB|BBBBB|nBBo.",
        "..oBB|BkBBB|BBBkB|BBo..",
        "..oBB|BBBnB|BnBBB|BBo..",
        "...oB|BkBBB|BBBkB|Bo...",
        "....o|BBBBB|BBBBB|o....",
        ".....|ooooo|ooooo|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkS|SGGoo|.....",
        "....o|kHHSS|SSGGG|o....",
        "...ok|HHHSS|SSSSG|So...",
        "..okH|HHHSS|SSSSS|SSSo.",
        "..oHH|HHHHh|SSSSG|GSSo.",
        ".okHH|HHHHh|SSSSb|bbSo.",
        ".okHH|Hhsds|SSSSS|SeESo",
        ".ohHH|hssdd|SSSSS|SSSSo",
        "..okH|BssSS|SSSSS|SSdso",
        "..oBB|BsSSS|SSSSS|BBo..",
        "..oBk|BBSSS|SSSBB|BMo..",
        "..oBB|BkBSS|SSBBB|mo...",
        "...oB|kBBBk|BBBkB|Bo...",
        "...oB|BnBBk|BBnBB|o....",
        "....o|BBkBB|BBkBo|.....",
        ".....|onBBB|nBBo.|.....",
        ".....|.oooo|oooo.|....."
      ] }
    }
  },
  "diogenes": {
    "colors": {
      "o": "#1a1420", "S": "#c89068", "G": "#dcaa80", "s": "#a8704c", "d": "#86563a", "p": "#bc7c5c",
      "E": "#2a1e1a", "e": "#efe8dc", "M": "#5a2a22", "m": "#b0aaa2", "b": "#8a847e", "H": "#a09a94",
      "h": "#7a7470", "k": "#c8c2bc", "B": "#b0aaa2", "n": "#7a746c", "R": "#7a6448", "q": "#8e7858",
      "r": "#5e4c36", "v": "#463826", "T": "#8e7858", "t": "#6e5a40", "W": "#a89878", "w": "#887858",
      "Z": "#5a4a36", "z": "#463826", "J": "#8a7a5a", "j": "#6a5a40", "y": "#5a4a36", "F": "#c89068",
      "f": "#a8704c"
    },
    "base": "_robe",
    "talk": {"M": "#2a1418", "m": "#5a2a26"},
    "blink": {"E": "#a8704c", "e": "#a8704c"},
    "parts": {
      "headFront": { "rows": [
        ".....|.oooo|oooo.|.....",
        "....o|okHkH|HkHko|o....",
        "...ok|HHkHH|HHkHH|ko...",
        "..okH|kHHHH|HHHHk|Hko..",
        ".okHH|kHSSS|SSSHk|HHko.",
        ".oHkH|SSSGG|GGSSS|HkHo.",
        "oHkHS|bbbSS|SSbbb|SHkHo",
        "oHHSS|eESSS|SSSEe|SSHHo",
        "okHSS|ssSSS|SSSss|SSHko",
        "oHBSS|SSSSs|dSSSS|SSBHo",
        ".oBBB|nBBBB|BBBBn|BBBo.",
        ".oBkB|BBBMM|MMBBB|BkBo.",
        ".oBBB|kBBmm|mmBBk|BBBo.",
        "..oBn|BBBkB|BkBBB|nBo..",
        "..oBB|kBnBB|BBnBk|BBo..",
        "...oB|BBkBB|BBkBB|Bo...",
        "....o|BBnBB|BBnBB|o....",
        ".....|ooBBB|BBBoo|.....",
        ".....|..ooo|ooo..|....."
      ] },
      "headSide": { "rows": [
        ".....|.oooo|ooo..|.....",
        "....o|okkkk|kkkoo|.....",
        "...ok|HkHHk|HHkHk|o....",
        "..okH|HkHHk|HHHkH|Ho...",
        ".okHH|HkHHH|kHHHH|So...",
        ".oHkH|HkHHk|HhSSG|GSo..",
        "okHHk|HHkHh|SSSSS|bbbo.",
        "oHHkH|Hhsds|SSSSS|SsESo",
        "okHHk|Hhssd|dSSSS|SSSSo",
        ".oHkH|BssSS|SSSSS|SSdso",
        "..oBB|BsSSS|SSSSS|BBo..",
        "..oBk|BBSSS|SSSBB|BMo..",
        "..oBB|BkBSS|SSBBB|mo...",
        "...oB|kBBBk|BBBkB|o....",
        "....o|BBnBB|kBBno|.....",
        ".....|onBBB|BBno.|.....",
        ".....|.oooo|ooo..|....."
      ] }
    }
  },
  "epicurus": {
    "colors": {
      "o": "#1a1420", "S": "#e0b08c", "G": "#f0c8a4", "s": "#c0906c", "d": "#9c6c50", "p": "#d89480",
      "E": "#2a1e1a", "e": "#efe8dc", "M": "#6a3a30", "m": "#4e3e30", "b": "#3a2c22", "H": "#4a3a2e",
      "h": "#2e241c", "k": "#6a5644", "B": "#4e3e30", "n": "#2e241c", "R": "#d8ccb0", "q": "#e8dec4",
      "r": "#b8ac90", "v": "#948a70", "T": "#ece4d0", "t": "#c8bca0", "W": "#f0ead8", "w": "#c8c0a8",
      "Z": "#a89a78", "z": "#887a5a", "J": "#8a7a5a", "j": "#6a5a40", "y": "#5a4a36", "F": "#7a5a3a",
      "f": "#9a7a50"
    },
    "base": "_robe",
    "talk": {"M": "#2a1418", "m": "#5a2a26"},
    "blink": {"E": "#c0906c", "e": "#c0906c"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookHk|kHkoo|.....",
        "....o|kHkHH|HHkHk|o....",
        "...ok|HHkHH|HHkHH|ko...",
        "..oHk|HSSSG|GSSSH|kHo..",
        "..oHH|SSSGG|GGSSS|HHo..",
        ".oHHS|bbbSS|SSbbb|SHHo.",
        "oHkSS|eESSS|SSSEe|SSkHo",
        "oHHSS|ssSSS|SSSss|SSHHo",
        "oHBSS|SSSSs|dSSSS|SSBHo",
        ".oBBn|BBBBB|BBBBB|nBBo.",
        ".oBkB|BBBMM|MMBBB|BkBo.",
        ".oBBB|kBBmm|mmBBk|BBBo.",
        "..oBB|BBkBB|BBkBB|BBo..",
        "..oBn|BBBBB|BBBBB|nBo..",
        "...oB|BkBBn|nBBkB|Bo...",
        "....o|BBBBB|BBBBB|o....",
        ".....|ooooo|ooooo|....."
      ] },
      "headSide": { "rows": [
        ".....|.oooo|ooo..|.....",
        "....o|okkkk|kkkoo|.....",
        "...ok|HkHHk|HHkHk|o....",
        "..okH|HkHHk|HHHkH|Ho...",
        ".okHH|HkHHH|kHHHH|So...",
        ".oHkH|HkHHk|HhSSS|GGo..",
        "okHHk|HHkHh|SSSSS|bbSo.",
        "oHHkH|Hhsds|SSSSS|SeESo",
        "okHHk|Hhssd|dSSSS|SSSSo",
        ".oHkH|BssSS|SSSSS|SSdso",
        "..oBB|BsSSS|SSSSS|BBo..",
        "..oBk|BBSSS|SSSBB|BMo..",
        "..oBB|BkBSS|SSBBB|mo...",
        "...oB|kBBBk|BBBkB|o....",
        "....o|BBnBB|kBBno|.....",
        ".....|onBBB|BBno.|.....",
        ".....|.oooo|ooo..|....."
      ] }
    }
  },
  "alexander": {
    "colors": {
      "o": "#1a1420", "S": "#e4b48c", "G": "#f4cca8", "s": "#c4946c", "d": "#a07050", "p": "#dc9a80",
      "E": "#4a3a2a", "e": "#efe8dc", "M": "#9a5048", "m": "#e4b48c", "b": "#9a6a28", "H": "#c8963c",
      "h": "#9a6a28", "k": "#e8c070", "R": "#8a2a3a", "q": "#a83a4a", "r": "#6a1e2c", "v": "#4a1420",
      "T": "#c8a050", "t": "#9a7a38", "W": "#e8e0cc", "w": "#bcb49e", "Z": "#d8b050", "z": "#9a7a38",
      "J": "#c8a050", "j": "#8a6a30", "y": "#6a5030", "F": "#7a5030", "f": "#9a6a40"
    },
    "base": "_robe",
    "talk": {"M": "#5a2a26", "m": "#7a3a34"},
    "blink": {"E": "#c4946c", "e": "#c4946c"},
    "parts": {
      "headFront": { "rows": [
        ".....|.oooo|oooo.|.....",
        "....o|okHkH|HkHko|o....",
        "...ok|HkHHk|kHHkH|ko...",
        "..okH|HkHHk|kHHkH|Hko..",
        ".okHk|HHkHH|HHkHH|kHko.",
        ".oHkH|SSSHk|kHSSS|HkHo.",
        "oHkHS|bbbSS|SSbbb|SHkHo",
        "oHHSS|eESSS|SSSEe|SSHHo",
        "okHSS|ssSSS|SSSss|SSHko",
        "oHHsS|SSSSS|dSSSS|SsHHo",
        ".oHos|SpSSS|SSSpS|soHo.",
        "..oos|SSSMM|MMSSS|soo..",
        "...os|SSSmm|mmSSS|so...",
        "....o|sSSSS|SSSSs|o....",
        ".....|oosss|sssoo|.....",
        ".....|..ooo|ooo..|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookHk|HkHoo|.....",
        "....o|kHkHH|kHHkH|o....",
        "...ok|HHkHH|kHHkH|So...",
        "..okH|kHHkH|HHkhS|So...",
        "..oHH|kHHkH|HhSSG|GSSo.",
        ".okHk|HHkHh|SSSSS|bbSo.",
        ".oHHk|HHhsd|sSSSS|SeESo",
        ".okHk|Hhssd|dSSSS|SSSSo",
        "..oHk|HhsSS|SSSSS|SSdso",
        "..okH|hhsSS|SSSSS|SSo..",
        "...oH|hsSSS|SSSSS|MSo..",
        "....o|hsSSS|SSSSm|So...",
        ".....|osSSS|SSSSS|So...",
        ".....|.ossS|SSSso|.....",
        ".....|..ooo|oooo.|....."
      ] }
    }
  },
  "suntzu": {
    "colors": {
      "o": "#1a1420", "R": "#4a5268", "q": "#6b7183", "r": "#383e4e", "v": "#252934", "T": "#d8c8a0",
      "t": "#b1a483", "W": "#5a4630", "w": "#483826", "Z": "#b8903a", "z": "#816529", "J": "#6cb898",
      "j": "#3c7a62", "y": "#252934", "F": "#2a2024", "f": "#4a4145", "S": "#dca77a", "G": "#e6c1a2",
      "s": "#bd9069", "d": "#9a7555", "p": "#dd9471", "E": "#1a1210", "e": "#efe8dc", "M": "#8e5746",
      "m": "#dca77a", "H": "#221c20", "h": "#1a1518", "k": "#646063", "b": "#1a1618", "C": "#c89a40",
      "c": "#8a6424"
    },
    "base": "_robe",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#bd9069", "e": "#bd9069"},
    "parts": {
      "headFront": { "rows": [
        ".....|...oo|oo...|.....",
        ".....|..oCC|cco..|.....",
        ".....|ooCCC|cccoo|.....",
        "....o|kHHHk|HHHHk|o....",
        "...ok|HHHHH|HHHHH|ko...",
        "..okH|HHHHH|HHHHH|Hko..",
        "..oHH|SSSGG|GGSSS|HHo..",
        ".ohHS|bbbSS|SSbbb|SHho.",
        "osSHS|eESSS|SSSEe|SHSso",
        "osSSS|ssSSS|SSSss|SSSso",
        ".osSS|SSSSs|dSSSS|SSso.",
        ".osSS|SbbbS|Sbbbb|SSso.",
        "..osS|SbSMM|MMSbS|Sso..",
        "..osS|bSSmm|mmSSb|Sso..",
        "...os|bSSbb|bbSSb|so...",
        "....o|obssb|bssbo|o....",
        ".....|.ooob|booo.|.....",
        ".....|....o|o....|....."
      ] },
      "headSide": { "rows": [
        ".....|...oo|oo...|.....",
        ".....|..oCC|cco..|.....",
        ".....|ooCCC|cccoo|.....",
        "....o|kkHHH|HHHHH|o....",
        "...ok|HHHHH|HHHHH|So...",
        "..okH|HHHHH|HHHhS|SSSo.",
        "..oHH|HHHHH|HhSSG|GSSo.",
        ".okHH|HHHHh|SSSSS|bbbo.",
        ".okHH|Hhsds|SSSSS|SsEo.",
        ".ohHH|hssdd|SSSSS|SSSSo",
        "..ohH|hssSS|SSSSS|SSdso",
        "...oh|hsSSS|SSSSb|bbo..",
        "...oh|sSSSS|SSSSb|MSo..",
        "....o|sSSSS|SSSbm|So...",
        ".....|osSSS|SSSbS|bo...",
        ".....|.ossS|SSbbb|o....",
        ".....|..ooo|oobo.|.....",
        ".....|.....|.oo..|....."
      ] }
    }
  },
  "ashoka": {
    "colors": {
      "o": "#1a1420", "R": "#3a5aa8", "q": "#5d78b8", "r": "#2c447e", "v": "#1d2d54", "T": "#e8c050",
      "t": "#be9d42", "W": "#e8c050", "w": "#ba9a40", "Z": "#c83a4a", "z": "#8c2934", "J": "#6cb898",
      "j": "#3c7a62", "y": "#1d2d54", "F": "#6a4a30", "f": "#80654f", "S": "#b07a52", "G": "#c8a286",
      "s": "#976947", "d": "#7b5539", "p": "#c17657", "E": "#1a1210", "e": "#efe8dc", "M": "#7e4637",
      "m": "#b07a52", "H": "#1e1a1d", "h": "#161416", "k": "#625f61", "b": "#1e1a1d", "C": "#ece0c0",
      "c": "#c8b88e", "x": "#9a8a64", "g": "#e8c050", "u": "#d83a4a"
    },
    "base": "_robe",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#976947", "e": "#976947"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        "....o|oCCcC|CCCCo|o....",
        "...oC|CCcCC|CcCCC|xo...",
        "..oCC|CcCCg|gCcCC|xxo..",
        "..oCc|CCCgu|ugCCc|Cxo..",
        "..oxC|CCCCg|gCCCC|xxo..",
        "..oxx|xxxxx|xxxxx|xxo..",
        ".osSS|bbbSS|SSbbb|SSso.",
        "oSoSS|eESSS|SSSEe|SSoSo",
        "oSoSS|ssSSS|SSSss|SSoSo",
        "ogsSS|SSSSs|dSSSS|SSsgo",
        ".osSS|bbbbS|Sbbbb|SSso.",
        "..osS|SbSMM|MMSbS|Sso..",
        "..osS|SSSmm|mmSSS|Sso..",
        "...os|SSSSS|SSSSS|so...",
        "....o|ossss|sssso|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        "....o|oCCCc|CCCoo|.....",
        "...oC|CCcCC|CcCCC|o....",
        "..oCC|CcCCC|cCCCg|go...",
        "..oCc|CCCcC|CCCgu|go...",
        "..oxC|CCCCc|CCCCg|xo...",
        "..oxx|xxxxx|xxxxx|xSo..",
        ".oxxx|xxxxS|SSSSS|bbSo.",
        ".ohHH|Hhsds|SSSSS|SeESo",
        ".ohHH|hssdd|SSSSS|SSSSo",
        "..ohH|hssSS|SSSSS|SSdso",
        "...oh|hgSSS|SSSSb|bbo..",
        "...oh|sgSSS|SSSSS|MSo..",
        "....o|sSSSS|SSSSm|So...",
        ".....|osSSS|SSSSS|o....",
        ".....|.ossS|SSSso|.....",
        ".....|..ooo|oooo.|....."
      ] }
    }
  },
  "paine": {
    "colors": {
      "o": "#1a1420", "R": "#5a4030", "q": "#735d4f", "r": "#443024", "v": "#2d2018", "T": "#6e5040",
      "t": "#443024", "W": "#f2efe6", "K": "#e8e4dc", "U": "#c8a050", "L": "#4a3424", "N": "#38271b",
      "F": "#1a1214", "f": "#352e30", "S": "#ecc4a4", "G": "#f2d6bf", "s": "#cba98d", "d": "#a58973",
      "p": "#e8a78c", "E": "#3a2a24", "e": "#efe8dc", "M": "#946256", "m": "#ecc4a4", "H": "#c8c4bc",
      "h": "#96938d", "k": "#d8d6d0", "b": "#8a8078", "y": "#1a1618"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#cba98d", "e": "#cba98d"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|kkkoo|.....",
        "....o|kHkHH|HHkHk|o....",
        "...ok|HHHHH|HHHHH|ko...",
        "..okH|HHSSS|SSSHH|Hko..",
        "..okH|SSSGG|GGSSS|Hko..",
        ".okHS|bbbSS|SSbbb|SHko.",
        "okHhS|eESSS|SSSEe|ShHko",
        "ohHhS|ssSSS|SSSss|ShHho",
        ".ohHS|SSSSs|dSSSS|SHho.",
        ".osSp|SSSSs|dSSSS|pSso.",
        "..osS|SSSMM|MMSSS|Sso..",
        "..osS|SSSmm|mmSSS|Sso..",
        "...os|SSSSS|SSSSS|so...",
        "....o|ossss|sssso|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkH|HHHoo|.....",
        "....o|kkHHH|HHHHH|o....",
        "...ok|HHHHH|HHHHS|So...",
        "..okH|HHHHH|HHSSS|SSSo.",
        "..oHH|HHHHH|hSSSG|GSSo.",
        ".okHH|HkHHh|SSSSS|bbSo.",
        ".okHH|hHHhs|SSSSS|eESSo",
        "oyyHH|hHHhd|SSSSS|SSSSo",
        "oyohH|hhhsS|SSSSS|SSSSo",
        ".oohH|hsSSS|SSSSS|SSdso",
        "...oh|sSSSS|SSSSS|MSo..",
        "....o|sSSSS|SSSSm|So...",
        ".....|osSSS|SSSSS|o....",
        ".....|.ossS|SSSso|.....",
        ".....|..ooo|oooo.|....."
      ] }
    }
  },
  "robespierre": {
    "colors": {
      "o": "#1a1420", "R": "#3a5a8a", "q": "#58739c", "r": "#2c4468", "v": "#1d2d45", "T": "#4e70a0",
      "t": "#2c4468", "W": "#f2efe6", "K": "#f2efe6", "U": "#e8c060", "L": "#d8c8a0", "N": "#a29678",
      "F": "#1a1214", "f": "#352e30", "S": "#f0d0b8", "G": "#f4decd", "s": "#ceb39e", "d": "#a89281",
      "p": "#eaae99", "E": "#3a3a4a", "e": "#efe8dc", "M": "#96665d", "m": "#f0d0b8", "H": "#f2efe8",
      "h": "#b6b3ae", "k": "#f6f4ef", "b": "#a8a098", "c": "#3a3a3a", "g": "#6aa888"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#ceb39e", "e": "#ceb39e"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|kkkoo|.....",
        "....o|kHHHk|HHHHk|o....",
        "...ok|HHHHH|HHHHH|ko...",
        "..okH|cggcc|ccggc|Hko..",
        "..oHS|SSSGG|GGSSS|SHo..",
        ".oHHS|bbbSS|SSbbb|SHHo.",
        "okHkS|eESSS|SSSEe|SkHko",
        "oHhHS|ssSSS|SSSss|SHhHo",
        "okHkS|SSSSs|dSSSS|SkHko",
        ".oHhS|SSSSs|dSSSS|ShHo.",
        "..osS|SSSMM|MMSSS|Sso..",
        "...os|SSSmm|mmSSS|so...",
        "....o|sSSSS|SSSSs|o....",
        ".....|ossss|sssso|.....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkH|HHHoo|.....",
        "....o|kkHHH|HHHHH|o....",
        "...ok|HHHHH|HHHcc|co...",
        "..okH|HHHHH|Hcggc|SSo..",
        "..oHH|HHHHH|HhSSG|GSo..",
        ".okHH|HHHHh|SSSSS|bbSo.",
        "okHkH|kHhsd|SSSSS|SeEo.",
        "oHhHh|HhhdS|SSSSS|SSSSo",
        "okHkH|kHsSS|SSSSS|SSdo.",
        ".oohH|hsSSS|SSSSS|SSo..",
        "...oh|sSSSS|SSSSS|Mo...",
        "....o|sSSSS|SSSSm|So...",
        ".....|osSSS|SSSSS|o....",
        ".....|.ossS|SSSso|.....",
        ".....|..ooo|oooo.|....."
      ] }
    }
  },
  "fdr": {
    "colors": {
      "o": "#1a1420", "R": "#3a4050", "q": "#585d6a", "r": "#2c303c", "v": "#1d2028", "T": "#3a4050",
      "t": "#2c303c", "W": "#f2efe6", "K": "#6a2a34", "U": "#585d6a", "L": "#3a4050", "N": "#2c303c",
      "F": "#1a1214", "f": "#352e30", "S": "#ecc4a4", "G": "#f2d6bf", "s": "#cba98d", "d": "#a58973",
      "p": "#e8a78c", "E": "#3a3a4a", "e": "#efe8dc", "M": "#946256", "m": "#ecc4a4", "H": "#9a948c",
      "h": "#746f69", "k": "#b8b4ae", "b": "#7a746c", "c": "#2a2426", "w": "#f2efe6", "x": "#e86a3a"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#cba98d", "e": "#cba98d"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|kkkoo|.....",
        "....o|kHHHk|HHHHk|o....",
        "...ok|HHHHH|HHHHH|ko...",
        "..okH|HSSSS|SSSSH|Hko..",
        "..ohS|SSSGG|GGSSS|Sho..",
        ".ohSS|bbbSS|SSbbb|SSho.",
        "oSoSc|eEcSc|cScEe|cSoSo",
        "oSoSS|ssSSS|SSSss|SSoSo",
        ".osSS|SSSSs|dSSSS|Swwwx",
        ".osSp|SSSSS|SSSSc|cSso.",
        "..osS|SSSMM|MMccS|Sso..",
        "..osS|SSSmm|mmSSS|Sso..",
        "...os|SSSSS|SSSSS|so...",
        "....o|ossss|sssso|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkH|HHHoo|.....",
        "....o|kkHHH|HHHHS|o....",
        "...ok|HHHHH|HHSSS|So...",
        "..okH|HHHHH|hSSSS|SSSo.",
        "..oHH|HHHHH|hSSSG|GSSo.",
        ".okHH|HHHHh|SSSSS|bbSo.",
        ".okHH|Hhsds|SSSSS|ceEc.",
        ".ohHH|hssdd|SSSSS|SSSSo",
        "..ohH|hssSS|SSSSS|SSdso",
        "...oh|hsSSS|SSSSS|SSo.x",
        "...oh|sSSSS|SSSSS|Mcww.",
        "....o|sSSSS|SSSSm|So...",
        ".....|osSSS|SSSSS|So...",
        ".....|.ossS|SSSso|.....",
        ".....|..ooo|oooo.|....."
      ] }
    }
  },
  "keynes": {
    "colors": {
      "o": "#1a1420", "R": "#3a3840", "q": "#58565d", "r": "#2c2a30", "v": "#1d1c20", "T": "#3a3840",
      "t": "#2c2a30", "W": "#f2efe6", "K": "#5a4a6a", "U": "#58565d", "L": "#3a3840", "N": "#2c2a30",
      "F": "#1a1214", "f": "#352e30", "S": "#ecc4a4", "G": "#f2d6bf", "s": "#cba98d", "d": "#a58973",
      "p": "#e8a78c", "E": "#3a2a24", "e": "#efe8dc", "M": "#946256", "m": "#ecc4a4", "H": "#4a3a30",
      "h": "#382c24", "k": "#80756e", "b": "#3a2c24"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#cba98d", "e": "#cba98d"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|kHHoo|.....",
        "....o|kHHHk|SHHHH|o....",
        "...ok|HHHHS|HHHHH|Ho...",
        "..okH|HHHSS|HHHHH|Hho..",
        "..ohH|SSSGG|GGSSS|Hho..",
        ".ohSS|bbbSS|SSbbb|SSho.",
        "oSoSS|eESSS|SSSEe|SSoSo",
        "oSoSS|ssSSS|SSSss|SSoSo",
        ".osSS|SSSSs|dSSSS|SSso.",
        ".osSp|Sbbbb|bbbbS|pSso.",
        "..osS|SSbMM|MMbSS|Sso..",
        "..osS|SSSmm|mmSSS|Sso..",
        "...os|SSSSS|SSSSS|so...",
        "....o|ossss|sssso|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkH|HHHoo|.....",
        "....o|kkHHH|HHHHH|o....",
        "...ok|HHHHH|HHHHH|So...",
        "..okH|HHHHH|HHHhS|So...",
        "..oHH|HHHHH|HhSSG|GSSo.",
        ".okHH|HHHHh|SSSSS|bbSo.",
        ".okHH|Hhsds|SSSSS|SeESo",
        ".ohHH|hssdd|SSSSS|SSSSo",
        "..ohH|hssSS|SSSSS|SSdso",
        "...oh|hsSSS|SSSSb|bbo..",
        "...oh|sSSSS|SSSSS|Mo...",
        "....o|sSSSS|SSSSm|o....",
        ".....|osSSS|SSSSS|o....",
        ".....|.ossS|SSSso|.....",
        ".....|..ooo|oooo.|....."
      ] }
    }
  },
  "hayek": {
    "colors": {
      "o": "#1a1420", "R": "#4a4c48", "q": "#656763", "r": "#383936", "v": "#252624", "T": "#4a4c48",
      "t": "#383936", "W": "#f2efe6", "K": "#6a3438", "U": "#656763", "L": "#4a4c48", "N": "#383936",
      "F": "#1a1214", "f": "#352e30", "S": "#ecc4a4", "G": "#f2d6bf", "s": "#cba98d", "d": "#a58973",
      "p": "#e8a78c", "E": "#4a4a5a", "e": "#efe8dc", "M": "#946256", "m": "#ecc4a4", "H": "#d8d4cc",
      "h": "#a29f99", "k": "#e4e1db", "b": "#a8a49c"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#cba98d", "e": "#cba98d"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ooSSG|GSSoo|.....",
        "....o|kSSGG|GGSSk|o....",
        "...ok|HSSSG|GSSSH|ko...",
        "..okH|HSSSS|SSSSH|Hko..",
        "..ohH|SSSGG|GGSSS|Hho..",
        ".ohHS|bbbSS|SSbbb|SHho.",
        "oSoHS|eESSS|SSSEe|SHoSo",
        "oSoSS|ssSSS|SSSss|SSoSo",
        ".osSS|SSSSs|dSSSS|SSso.",
        ".osSp|SSbbb|bbbSS|pSso.",
        "..osS|SSSMM|MMSSS|Sso..",
        "..osS|SSSmm|mmSSS|Sso..",
        "...os|SSSSS|SSSSS|so...",
        "....o|ossss|sssso|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ooSSG|GGGoo|.....",
        "....o|kSSSS|SSGGG|o....",
        "...ok|HSSSS|SSSSG|So...",
        "..okH|HHSSS|SSSSS|SSo..",
        "..ohH|HHHSS|SSSSG|GSSo.",
        ".okHH|HHHHS|SSSSS|bbSo.",
        ".okHH|Hhsds|SSSSS|SeESo",
        ".ohHH|hssdd|SSSSS|SssSo",
        "..ohH|hssSS|SSSSS|SSdso",
        "...oh|hsSSS|SSSSS|bbo..",
        "...oh|sSSSS|SSSSS|MSo..",
        "....o|sSSSS|SSSSm|So...",
        ".....|osSSS|SSSSS|So...",
        ".....|.ossS|SSSso|.....",
        ".....|..ooo|oooo.|....."
      ] }
    }
  },
  "lky": {
    "colors": {
      "o": "#1a1420", "R": "#ece8e0", "q": "#efebe5", "r": "#b1aea8", "v": "#a09a8c", "T": "#ece8e0",
      "t": "#b1aea8", "W": "#ece8e0", "K": "#f6f4ee", "U": "#c8c2b6", "L": "#dcd8ce", "N": "#a5a29a",
      "F": "#1a1214", "f": "#352e30", "S": "#e4b890", "G": "#eccdb1", "s": "#c49e7c", "d": "#a08165",
      "p": "#e39f7f", "E": "#1e1618", "e": "#efe8dc", "M": "#925d4e", "m": "#e4b890", "H": "#262224",
      "h": "#1c1a1b", "k": "#676466", "b": "#1e1a1d"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#c49e7c", "e": "#c49e7c"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|HHHoo|.....",
        "....o|kkkHH|HHHHH|o....",
        "...ok|kHHHH|HHHHH|Ho...",
        "..okH|HHHHH|HHHHH|HHo..",
        "..oHH|HSSGG|GGSSS|Sho..",
        ".ohHS|bbbSS|SSbbb|SSho.",
        "oSoSS|eESSS|SSSEe|SSoSo",
        "oSoSS|ssSSS|SSSss|SSoSo",
        ".osSS|SSSSs|dSSSS|SSso.",
        ".osSp|SSSSS|SSSSS|pSso.",
        "..osS|SSSMM|MMSSS|Sso..",
        "..osS|SSSmm|mmSSS|Sso..",
        "...os|SSSSS|SSSSS|so...",
        "....o|ossss|sssso|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|kkHoo|.....",
        "....o|kkkHH|HHHHH|o....",
        "...ok|HHHHH|HHHHH|Ho...",
        "..okH|HHHHH|HHHHH|hSSo.",
        "..oHH|HHHHH|HhhSG|GSSo.",
        ".okHH|HHHHh|SSSSS|bbbo.",
        ".okHH|Hhsds|SSSSS|SsEo.",
        ".ohHH|hssdd|SSSSS|SSSSo",
        "..ohH|hssSS|SSSSS|SSdo.",
        "...oh|hsSSS|SSSSS|SSo..",
        "...oh|sSSSS|SSSSS|Mo...",
        "....o|sSSSS|SSSSm|So...",
        ".....|osSSS|SSSSS|So...",
        ".....|.ossS|SSSso|.....",
        ".....|..ooo|oooo.|....."
      ] }
    }
  },
  "deng": {
    "colors": {
      "o": "#1a1420", "R": "#4a4e4a", "q": "#656965", "r": "#383a38", "v": "#252725", "T": "#4a4e4a",
      "t": "#383a38", "W": "#4a4e4a", "K": "#4a4e4a", "U": "#7a7e7a", "L": "#4a4e4a", "N": "#383a38",
      "F": "#1a1214", "f": "#352e30", "S": "#e8c09c", "G": "#efd3ba", "s": "#c8a586", "d": "#a2866d",
      "p": "#e5a487", "E": "#1e1618", "e": "#efe8dc", "M": "#936052", "m": "#e8c09c", "H": "#1e1a1e",
      "h": "#161416", "k": "#625f62", "b": "#1e1a1d", "g": "#b89a80", "X": "#5e625e"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#c8a586", "e": "#c8a586"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|kkkoo|.....",
        "....o|kHHHH|HHHHk|o....",
        "...og|HHHHH|HHHHH|go...",
        "..ogg|HHHHH|HHHHH|ggo..",
        "..ogS|SSSGG|GGSSS|Sgo..",
        ".ogSS|bbbSS|SSbbb|SSgo.",
        "oSoSS|eESSS|SSSEe|SSoSo",
        "oSoSS|ssSSS|SSSss|SSoSo",
        ".osSS|SSSSs|dSSSS|SSso.",
        ".osSp|SSSSS|SSSSS|pSso.",
        ".osSS|SSSMM|MMSSS|SSso.",
        "..osS|SSSmm|mmSSS|Sso..",
        "...os|SSSSS|SSSSS|so...",
        "....o|ossss|sssso|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|kkkoo|.....",
        "....o|kHHHH|HHHHH|o....",
        "...oH|HHHHH|HHHHH|So...",
        "..ogg|HHHHH|HHHhS|SSSo.",
        "..ogg|gggHH|hSSSG|GSSo.",
        ".oggg|ggggh|SSSSS|bbbo.",
        ".oggg|gSsds|SSSSS|SsEo.",
        ".oggg|sssdd|SSSSS|SSSSo",
        "..ogg|sssSS|SSSSS|SSdo.",
        "..oss|sSSSS|SSSSS|SSo..",
        "..osS|SSSSS|SSSSS|MSo..",
        "...os|SSSSS|SSSSm|So...",
        "....o|sSSSS|SSSSS|o....",
        ".....|ossSS|SSSss|o....",
        ".....|.oooo|ooooo|....."
      ] },
      "collarFront": { "off": [0, 16], "rows": [
        "......|....oX|Xo....|......"
      ] }
    }
  },
  "nehru": {
    "colors": {
      "o": "#1a1420", "R": "#d8ccb0", "q": "#ded4bc", "r": "#a29984", "v": "#6c6658", "T": "#d8ccb0",
      "t": "#a29984", "W": "#d8ccb0", "K": "#d8ccb0", "U": "#a89c80", "L": "#f0ece2", "N": "#b4b1aa",
      "F": "#5a3a24", "f": "#6e523e", "S": "#c08a66", "G": "#d3ad94", "s": "#a57758", "d": "#866147",
      "p": "#cb8164", "E": "#1e1614", "e": "#efe8dc", "M": "#844c3e", "m": "#c08a66", "H": "#c8c4bc",
      "h": "#96938d", "k": "#d8d6d0", "b": "#6a625a", "C": "#f6f4ee", "c": "#d4d0c6", "X": "#ebe2cc",
      "u": "#c83040", "n": "#3a7a3a"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#a57758", "e": "#a57758"},
    "parts": {
      "headFront": { "rows": [
        ".....|.oooo|oooo.|.....",
        "....o|oCCCC|CCCCo|o....",
        "...oC|CCCCC|CCCCC|Co...",
        "..oCC|CCCCC|CCCCC|CCo..",
        "..occ|ccccc|ccccc|cco..",
        "..ohS|SSSGG|GGSSS|Sho..",
        ".ohSS|bbbSS|SSbbb|SSho.",
        "oSoSS|eESSS|SSSEe|SSoSo",
        "oSoSS|ssSSS|SSSss|SSoSo",
        ".osSS|SSSSs|dSSSS|SSso.",
        ".osSp|SSSSS|SSSSS|pSso.",
        "..osS|SSSMM|MMSSS|Sso..",
        "..osS|SSSmm|mmSSS|Sso..",
        "...os|SSSSS|SSSSS|so...",
        "....o|ossss|sssso|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|.....|.....|.....",
        "...oo|ooooo|ooooo|o....",
        "..oCC|CCCCC|CCCCC|Co...",
        "..oCC|CCCCC|CCCCC|CCo..",
        "..occ|ccccc|ccccc|cco..",
        "..ohH|HHHHH|hSSSG|GSSo.",
        ".okHH|HHHHh|SSSSS|bbSo.",
        ".okHH|Hhsds|SSSSS|SeESo",
        ".ohHH|hssdd|SSSSS|SssSo",
        "..ohH|hssSS|SSSSS|SSdso",
        "...oh|hsSSS|SSSSS|SSo..",
        "...oh|sSSSS|SSSSS|Mo...",
        "....o|sSSSS|SSSSm|So...",
        ".....|osSSS|SSSSS|o....",
        ".....|.ossS|SSSso|.....",
        ".....|..ooo|oooo.|....."
      ] },
      "collarFront": { "off": [0, 16], "rows": [
        "......|....oX|Xo....|......",
        "......|......|......|......",
        "......|......|..uu..|......",
        "......|......|..nu..|......"
      ] },
      "collarSide": { "off": [0, 17], "rows": [
        "......|......|.uu...|......",
        "......|......|.nu...|......"
      ] }
    }
  },
  "ford": {
    "colors": {
      "o": "#1a1420", "R": "#3a3e48", "q": "#585b63", "r": "#2c2e36", "v": "#1d1f24", "T": "#3a3e48",
      "t": "#2c2e36", "W": "#f2efe6", "K": "#2a2e3a", "U": "#585b63", "L": "#3a3e48", "N": "#2c2e36",
      "F": "#1a1214", "f": "#352e30", "S": "#ecc4a4", "G": "#f2d6bf", "s": "#cba98d", "d": "#a58973",
      "p": "#e8a78c", "E": "#4a4a5a", "e": "#efe8dc", "M": "#946256", "m": "#ecc4a4", "H": "#b8b0a8",
      "h": "#8a847e", "k": "#cdc8c2", "b": "#8a8078"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#cba98d", "e": "#cba98d"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|kkkoo|.....",
        "....o|kHHHk|HHHHk|o....",
        "...ok|HHHHS|HHHHH|ko...",
        "..okH|HHHSS|SHHHH|Hko..",
        "..ohS|SSSGG|GGSSS|Sho..",
        ".ohSS|bbbSS|SSbbb|SSho.",
        "oSoSS|eESSS|SSSEe|SSoSo",
        "oSoSS|ssSSS|SSSss|SSoSo",
        ".osSS|SSSSs|dSSSS|SSso.",
        "..osS|SSSSS|SSSSS|Sso..",
        "..osS|SSSMM|MMSSS|Sso..",
        "...os|SSSmm|mmSSS|so...",
        "....o|sSSSS|SSSSs|o....",
        ".....|ossss|sssso|.....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkH|HHHoo|.....",
        "....o|kkHHH|HHHHH|o....",
        "...ok|HHHHH|HHHHS|So...",
        "..okH|HHHHH|HHHSS|SSSo.",
        "..oHH|HHHHH|HhSSG|GSSo.",
        ".okHH|HHHHh|SSSSS|bbSo.",
        ".okHH|Hhsds|SSSSS|SeESo",
        ".ohHH|hssdd|SSSSS|SSSSo",
        "..ohH|hssSS|SSSSS|SSdso",
        "...oh|hsSSS|SSSSS|SSo..",
        "...oh|sSSSS|SSSSS|Mo...",
        "....o|sSSSS|SSSSm|So...",
        ".....|osSSS|SSSSo|.....",
        ".....|.ossS|SSsso|.....",
        ".....|..ooo|oooo.|....."
      ] }
    }
  },
  "carnegie": {
    "colors": {
      "o": "#1a1420", "R": "#2a2a30", "q": "#4a4a4f", "r": "#202024", "v": "#151518", "T": "#2a2a30",
      "t": "#202024", "W": "#f2efe6", "K": "#3a3a44", "U": "#4a4a4f", "L": "#2a2a30", "N": "#202024",
      "F": "#1a1214", "f": "#352e30", "S": "#ecc4a4", "G": "#f2d6bf", "s": "#cba98d", "d": "#a58973",
      "p": "#e8a78c", "E": "#4a4a5a", "e": "#efe8dc", "M": "#946256", "m": "#ecc4a4", "H": "#e8e4e0",
      "h": "#aeaba8", "k": "#efece9", "b": "#d0ccc6", "B": "#ecebe6", "n": "#bcb8b2"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#cba98d", "e": "#cba98d"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ooSSG|GSSoo|.....",
        "....o|SSSGG|GGSSS|o....",
        "...ok|HSSSG|GSSSH|ko...",
        "..okH|HSSSS|SSSSH|Hko..",
        "..oHH|SSSGG|GGSSS|HHo..",
        ".oHHS|bbbSS|SSbbb|SHHo.",
        "oSoHS|eESSS|SSSEe|SHoSo",
        "oSoBS|ssSSS|SSSss|SBoSo",
        ".oBBS|SSSSs|dSSSS|SBBo.",
        ".oBBB|SBBBB|BBBBS|BBBo.",
        ".onBB|BBBMM|MMBBB|BBno.",
        "..onB|BBBmm|mmBBB|Bno..",
        "..onB|BBBBB|BBBBB|Bno..",
        "...on|BBBBB|BBBBn|no...",
        "....o|onnnn|nnnno|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ooSSG|GGGoo|.....",
        "....o|kSSSS|SSGGG|o....",
        "...ok|HSSSS|SSSSG|So...",
        "..okH|HHSSS|SSSSS|SSSo.",
        "..oHH|HHHSS|SSSSG|GSSo.",
        ".okHH|HHHHS|SSSSS|bbbo.",
        ".okHH|Hhsds|SSSSS|SsEo.",
        ".ohHH|hssdd|SSSSS|SSSSo",
        "..ohH|hBSSS|SSSSS|SSdo.",
        "...oh|BBBSS|SSSSB|BBo..",
        "...on|BBBBB|BBBBB|MBo..",
        "....o|nBBBB|BBBBm|Bo...",
        ".....|onBBB|BBBBB|Bo...",
        ".....|.onnB|BBBBB|o....",
        ".....|..ooo|ooooo|....."
      ] }
    }
  },
  "troosevelt": {
    "colors": {
      "o": "#1a1420", "R": "#5a4a38", "q": "#736556", "r": "#44382a", "v": "#2d251c", "T": "#5a4a38",
      "t": "#44382a", "W": "#f2efe6", "K": "#2a2426", "U": "#736556", "L": "#5a4a38", "N": "#44382a",
      "F": "#1a1214", "f": "#352e30", "S": "#ecc0a0", "G": "#f2d3bc", "s": "#cba58a", "d": "#a58670",
      "p": "#e8a48a", "E": "#3a3a4a", "e": "#efe8dc", "M": "#946054", "m": "#ecc0a0", "H": "#6a5040",
      "h": "#503c30", "k": "#978479", "b": "#4a3628", "c": "#2a2426"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#cba58a", "e": "#cba58a"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|kkkoo|.....",
        "....o|kHHHk|HHHHk|o....",
        "...ok|HHHHH|HHHHH|ko...",
        "..okH|HHHHH|HHHHH|Hko..",
        "..ohS|SSSGG|GGSSS|Sho..",
        ".ohSS|bbbSS|SSbbb|SSho.",
        "oSoSc|eEcSc|cScEe|cSoSo",
        "oSoSS|ssSSS|SSSss|SSoSo",
        ".osSS|SSSSs|dSSSS|SSso.",
        ".osSb|bbbbb|bbbbb|bSso.",
        ".osSb|bbMMM|MMMbb|bSso.",
        "..osS|SSeee|eeeSS|Sso..",
        "...os|SSSmm|mmSSS|so...",
        "....o|ossss|sssso|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkH|HHHoo|.....",
        "....o|kkHHH|HHHHH|o....",
        "...ok|HHHHH|HHHHH|So...",
        "..okH|HHHHH|HHHhS|SSSo.",
        "..oHH|HHHHH|HhSSG|GSSo.",
        ".okHH|HHHHh|SSSSS|bbSo.",
        ".okHH|Hhsds|SSSSS|ceEc.",
        ".ohHH|hssdd|SSSSS|SSSSo",
        "..ohH|hssSS|SSSSS|SSdso",
        "...oh|hsSSS|SSSbb|bbo..",
        "...oh|sSSSS|SSSSe|eSo..",
        "....o|sSSSS|SSSSm|So...",
        ".....|osSSS|SSSSS|So...",
        ".....|.ossS|SSSso|.....",
        ".....|..ooo|oooo.|....."
      ] }
    }
  },
  "wilson": {
    "colors": {
      "o": "#1a1420", "R": "#2a2a34", "q": "#4a4a52", "r": "#202027", "v": "#15151a", "T": "#2a2a34",
      "t": "#202027", "W": "#f2efe6", "K": "#4a4a5a", "U": "#4a4a52", "L": "#2a2a34", "N": "#202027",
      "F": "#1a1214", "f": "#352e30", "S": "#ecc8ac", "G": "#f2d8c5", "s": "#cbac94", "d": "#a58c78",
      "p": "#e8a991", "E": "#3a3a4a", "e": "#efe8dc", "M": "#946358", "m": "#ecc8ac", "H": "#b8b0a8",
      "h": "#8a847e", "k": "#cdc8c2", "b": "#8a8078", "c": "#8a8a98"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#cbac94", "e": "#cbac94"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|kkkoo|.....",
        "....o|kHHHk|HHHHk|o....",
        "...ok|HHHHS|HHHHH|ko...",
        "..okH|HHHSS|SHHHH|Hko..",
        "..ohS|SSSGG|GGSSS|Sho..",
        ".ohSS|bbbSS|SSbbb|SSho.",
        "oSoSc|eEcSc|cScEe|cSoSo",
        "oSoSS|ssSSS|SSSss|SSoSo",
        ".osSS|SSSSs|dSSSS|SSso.",
        "..osS|SSSSs|dSSSS|Sso..",
        "..osS|SSSSS|SSSSS|Sso..",
        "..osS|SSSMM|MMSSS|Sso..",
        "...os|SSSmm|mmSSS|so...",
        "...os|SSSSS|SSSSS|so...",
        "....o|ossss|sssso|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkH|HHHoo|.....",
        "....o|kkHHH|HHHHH|o....",
        "...ok|HHHHH|HHHHS|So...",
        "..okH|HHHHH|HHHSS|SSSo.",
        "..oHH|HHHHH|HhSSG|GSSo.",
        ".okHH|HHHHh|SSSSS|bbSo.",
        ".okHH|Hhsds|SSSSS|ceEc.",
        ".ohHH|hssdd|SSSSS|SSSSo",
        "..ohH|hssSS|SSSSS|SSSSo",
        "...oh|hsSSS|SSSSS|SSdso",
        "...oh|sSSSS|SSSSS|Soo..",
        "....o|sSSSS|SSSSS|MSo..",
        ".....|osSSS|SSSSm|So...",
        ".....|.ossS|SSSSS|So...",
        ".....|..ooo|ooooo|o...."
      ] }
    }
  },
  "debs": {
    "colors": {
      "o": "#1a1420", "R": "#3e3e46", "q": "#5b5b62", "r": "#2e2e34", "v": "#1f1f23", "T": "#3e3e46",
      "t": "#2e2e34", "W": "#f2efe6", "K": "#2a2a30", "U": "#5b5b62", "L": "#3e3e46", "N": "#2e2e34",
      "F": "#1a1214", "f": "#352e30", "S": "#ecc4a4", "G": "#f2d6bf", "s": "#cba98d", "d": "#a58973",
      "p": "#e8a78c", "E": "#3a3a4a", "e": "#efe8dc", "M": "#946256", "m": "#ecc4a4", "H": "#c8b8a0",
      "h": "#968a78", "k": "#d8cdbc", "b": "#a09078"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#cba98d", "e": "#cba98d"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ooSSG|GSSoo|.....",
        "....o|SSSGG|GGSSS|o....",
        "...oS|SSSSG|GSSSS|So...",
        "..osS|SSSSS|SSSSS|Sso..",
        "..ohS|SSSSS|SSSSS|Sho..",
        ".ohHS|bbbSS|SSbbb|SHho.",
        "oSoHS|eESSS|SSSEe|SHoSo",
        "oSoSS|ssSSS|SSSss|SSoSo",
        ".osSS|SSSSs|dSSSS|SSso.",
        ".osSp|SSSSS|SSSSS|pSso.",
        "..osS|SSMMM|MMMSS|Sso..",
        "..osS|SSSmm|mmSSS|Sso..",
        "...os|SSSSS|SSSSS|so...",
        "....o|ossss|sssso|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ooSSG|GGGoo|.....",
        "....o|sSSSS|SSGGG|o....",
        "...os|SSSSS|SSSSG|So...",
        "..osS|SSSSS|SSSSS|SSSo.",
        "..ohS|SSSSS|SSSSG|GSSo.",
        ".okHH|SSSSS|SSSSS|bbSSo",
        ".okHH|Hhsds|SSSSS|SeESo",
        ".ohHH|hssdd|SSSSS|SSSSo",
        "..ohH|hssSS|SSSSS|SSdso",
        "...oh|hsSSS|SSSSS|SSo..",
        "...oh|sSSSS|SSSSS|Mo...",
        "....o|sSSSS|SSSSm|So...",
        ".....|osSSS|SSSSS|o....",
        ".....|.ossS|SSSso|.....",
        ".....|..ooo|oooo.|....."
      ] }
    }
  },
  "truman": {
    "colors": {
      "o": "#1a1420", "R": "#4a505a", "q": "#656a73", "r": "#383c44", "v": "#25282d", "T": "#4a505a",
      "t": "#383c44", "W": "#f2efe6", "K": "#2a3a5a", "U": "#656a73", "L": "#4a505a", "N": "#383c44",
      "F": "#1a1214", "f": "#352e30", "S": "#ecc4a4", "G": "#f2d6bf", "s": "#cba98d", "d": "#a58973",
      "p": "#e8a78c", "E": "#3a3a4a", "e": "#efe8dc", "M": "#946256", "m": "#ecc4a4", "H": "#a8a098",
      "h": "#7e7872", "k": "#c2bcb7", "b": "#868078", "c": "#2a2628"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#cba98d", "e": "#cba98d"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|kkkoo|.....",
        "....o|kHHHk|HHHHk|o....",
        "...ok|HHHHH|HHHHH|ko...",
        "..okH|HHHHH|HHHHH|Hko..",
        "..ohS|SSSGG|GGSSS|Sho..",
        ".ohSc|cccSS|SSccc|cSho.",
        "oSoSc|eEcSS|SScEe|cSoSo",
        "oSoSc|cccSS|SSccc|cSoSo",
        ".osSS|SSSSs|dSSSS|SSso.",
        ".osSp|SSSSS|SSSSS|pSso.",
        "..osS|SSSMM|MMSSS|Sso..",
        "..osS|SSSmm|mmSSS|Sso..",
        "...os|SSSSS|SSSSS|so...",
        "....o|ossss|sssso|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkH|HHHoo|.....",
        "....o|kkHHH|HHHHH|o....",
        "...ok|HHHHH|HHHHS|So...",
        "..okH|HHHHH|HHHSS|SSo..",
        "..oHH|HHHHH|HhSSG|GSSo.",
        ".okHH|HHHHh|SSSSc|ccco.",
        ".okHH|Hhsds|ccccc|eEco.",
        ".ohHH|hssdd|SSSSc|ccSSo",
        "..ohH|hssSS|SSSSS|SSdo.",
        "...oh|hsSSS|SSSSS|SSo..",
        "...oh|sSSSS|SSSSS|Mo...",
        "....o|sSSSS|SSSSm|So...",
        ".....|osSSS|SSSSS|So...",
        ".....|.ossS|SSSso|.....",
        ".....|..ooo|oooo.|....."
      ] }
    }
  },
  "macarthur": {
    "colors": {
      "o": "#1a1420", "R": "#b8a070", "q": "#c3ae85", "r": "#8a7854", "v": "#5c5038", "T": "#b8a070",
      "t": "#8a7854", "W": "#c8b480", "K": "#a89060", "U": "#d8c070", "L": "#b8a070", "N": "#8a7854",
      "F": "#3a2418", "f": "#523e34", "S": "#e8bc98", "G": "#efd0b7", "s": "#c8a283", "d": "#a2846a",
      "p": "#e5a184", "E": "#1e1618", "e": "#efe8dc", "M": "#935e51", "m": "#e8bc98", "H": "#2a2426",
      "h": "#201b1c", "k": "#6a6667", "b": "#2a2426", "C": "#c0a878", "c": "#1e1a1c", "x": "#3a2e22",
      "g": "#e8c050", "y": "#b08a30", "n": "#2a3a34", "l": "#6a8a80", "Y": "#e8c878", "z": "#b8904a",
      "w": "#3a2418"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#c8a283", "e": "#c8a283"},
    "parts": {
      "headFront": { "rows": [
        ".....|.oooo|oooo.|.....",
        "...oo|CCCCC|CCCCC|oo...",
        "..oCC|CCCCg|gCCCC|CCo..",
        "..oCC|CCCgg|ggCCC|CCo..",
        "..oxx|xxxxx|xxxxx|xxo..",
        "..oyg|ygygy|gygyg|ygo..",
        ".ohSS|SSSSS|SSSSS|SSho.",
        "oSoSc|ccccS|Scccc|cSoSo",
        "oSoSc|nlnnc|cnnln|cSoSo",
        ".osSS|cnnnc|cnnnc|SSso.",
        ".osSS|SSSSs|dSSSS|SSso.",
        ".osSp|SSSSS|SSSSS|pSso.",
        "..osS|SSSMM|MMwwY|zzo..",
        "..osS|SSSmm|mmSoY|zzo..",
        "...os|SSSSS|SSSoY|zzo..",
        "....o|ossss|sssoo|oo...",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|.oooo|ooo..|.....",
        "...oo|CCCCC|CCCoo|.....",
        "..oCC|CCCCC|CCgCC|o....",
        "..oCC|CCCCC|CCggC|Co...",
        "..oxx|xxxxx|xxxxx|xo...",
        "..ohH|HHHHH|hyygy|gyoo.",
        ".okHH|HHHHh|SSSSS|SSo..",
        ".okHH|HHHHh|SSScc|cco..",
        ".okHH|Hhsds|SSSnl|ncSo.",
        ".ohHH|hssdd|SSSSn|nSSSo",
        "..ohH|hssSS|SSSSS|SSdso",
        "...oh|hsSSS|SSSSS|SSo..",
        "...oh|sSSSS|SSSSS|Mwwo.",
        "....o|sSSSS|SSSSm|SoYzo",
        ".....|osSSS|SSSSS|oYzo.",
        ".....|.ossS|SSSso|ooo..",
        ".....|..ooo|ooooo|oo..."
      ] }
    }
  },
  "gill": {
    "colors": {
      "o": "#1a1420", "E": "#2a2020", "e": "#efe8dc", "S": "#e2ae88", "G": "#ebc6ac", "s": "#c29675",
      "d": "#9e7a5f", "p": "#de9676", "H": "#1e1818", "h": "#0e0a0a", "k": "#3a3030", "b": "#161010",
      "M": "#7a3a34", "X": "#f6f2ea", "R": "#1c2132", "q": "#3c404f", "r": "#151926", "v": "#0e1019",
      "T": "#191e2d", "t": "#151926", "W": "#f2efe6", "K": "#b8222e", "U": "#3c404f", "L": "#1c2132",
      "N": "#151926", "F": "#1a1214", "f": "#352e30", "A": "#8a1622", "D": "#f2efe6", "Y": "#d83a3a",
      "Z": "#3a5aa8"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#c29675", "e": "#c29675"},
    "parts": {
      "headFront": { "rows": [
        ".....|.oooo|ooo..|.....",
        "....o|okkkk|kkkoo|.....",
        "...ok|kkkkk|kkkkk|o....",
        "..okH|HkkHH|kkHHk|Hko..",
        "..oHH|HHHHH|HHHHH|HHo..",
        "..ohH|HSSGG|GGSSH|Hho..",
        "..ohS|SSSGG|GSSSS|Sho..",
        ".ohSS|bbbbS|Sbbbb|SSho.",
        "osSSS|eESSS|SSSEe|SSSso",
        "osSSS|ssSSS|SSSss|SSSso",
        ".osSS|SSSSs|dSSSS|SSso.",
        ".osSp|SSSSS|SSSSS|pSso.",
        "..osS|SMXXX|XXXMS|Sso..",
        "..osS|SSMMM|MMMSS|Sso..",
        "...os|SSSSS|SSSSS|so...",
        "....o|sssSS|SSsss|o....",
        ".....|ooooo|ooooo|....."
      ] },
      "headSide": { "rows": [
        ".....|.oooo|oo...|.....",
        "....o|okkkk|kkoo.|.....",
        "...ok|kkkkk|kkkko|.....",
        "..okH|HHHHH|HHHkk|o....",
        "..ohH|HHHHH|HHHHk|Ho...",
        "..ohH|HHHHH|HHSSG|GSSo.",
        "..ohH|HHHHH|hSSSG|GSSo.",
        ".ohhH|HHHHh|SSSSb|bbSo.",
        ".ohhH|Hhsds|SSSSS|SeESo",
        ".ohHH|hssdd|SSSSS|SSSSo",
        "..ohH|hssSS|SSSSS|SSdso",
        "...oh|hsSSS|SSSSS|SSo..",
        "...oh|sSSSS|SSSSS|MXo..",
        "....o|sSSSS|SSSSM|Mo...",
        ".....|osSSS|SSSSS|So...",
        ".....|.ossS|SSsso|.....",
        ".....|..ooo|oooo.|....."
      ] },
      "collarFront": { "off": [0, 16], "rows": [
        "......|....WK|KW....|......",
        "......|.....K|D..YZ.|......",
        "......|.....D|A.....|......",
        "......|.....K|A.....|......",
        "......|.....K|D.....|......",
        "......|.....A|A.....|......"
      ] },
      "collarSide": { "off": [0, 16], "rows": [
        "......|......|...K..|......",
        "......|......|...D..|......"
      ] }
    }
  },
  "massie": {
    "colors": {
      "o": "#1a1420", "S": "#e8b49a", "G": "#f4ccb4", "s": "#c89478", "d": "#a4765e", "p": "#e0927e",
      "E": "#3a5a84", "e": "#efe8dc", "M": "#7a3e38", "m": "#9c968e", "b": "#5e5852", "H": "#6e6a66",
      "h": "#504c4a", "k": "#a8a49e", "g": "#9e9a94", "B": "#9c968e", "n": "#726c66", "x": "#6e5444",
      "R": "#2c3858", "q": "#3e4c70", "r": "#202a44", "v": "#141a2c", "T": "#26304e", "t": "#1c2440",
      "W": "#f2efe6", "K": "#3a7a76", "A": "#285a58", "Y": "#6aa8a2", "U": "#3e4c70", "L": "#2c3858",
      "N": "#202a44", "F": "#1a1214", "f": "#2e2428"
    },
    "base": "_coat",
    "talk": {"M": "#2a1414", "m": "#5a2a26"},
    "blink": {"E": "#c89478", "e": "#c89478"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        "....o|okkkk|kkkko|o....",
        "...ok|kHHHk|kHHHH|ko...",
        "..okH|HHHHH|HHHHH|Hko..",
        "..ogH|HHhHH|HHhHH|Hgo..",
        "..ogS|SSSGG|GGSSS|Sgo..",
        ".ogSS|bbbSS|SSbbb|SSgo.",
        "oSoSS|eESSS|SSSEe|SSoSo",
        "oSoSS|ssSSS|SSSss|SSoSo",
        ".osSS|SSSSs|dSSSS|SSso.",
        ".osSp|SSSSS|SSSSS|pSso.",
        "..oBS|Sxxxx|xxxxS|SBo..",
        "..oBB|BBBMM|MMBBB|BBo..",
        "..oBB|nBBmm|mmBBn|BBo..",
        "...oB|BBBBB|BBBBB|Bo...",
        "....o|nBBBB|BBBBn|o....",
        ".....|ooooo|ooooo|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        "....o|okkkk|kkkoo|.....",
        "...ok|kkHHH|HHHkk|o....",
        "..okH|HHHHH|HHHHH|ko...",
        "..ogH|HHHHH|HHHhS|o....",
        "..ogg|HHHHH|HhSSG|GSo..",
        ".oggg|gHHHh|SSSSS|bbSSo",
        ".oggg|gssds|SSSSS|SeESo",
        ".oggg|gssdd|SSSSS|SssSo",
        "..ogg|BssSS|SSSSS|SSdso",
        "...oB|BBSSS|SSSSS|SSo..",
        "...oB|BBBSS|SSSSx|xxo..",
        "....o|BBBBB|BBBBB|Mo...",
        "....o|nBBBB|BBBBm|Bo...",
        ".....|onBBB|BBBBo|.....",
        ".....|.oooo|oooo.|....."
      ] },
      "collarFront": { "off": [0, 16], "rows": [
        "......|....WK|KW....|......",
        "......|.....K|K.....|......",
        "......|.....Y|A.....|......",
        "......|.....K|A.....|......",
        "......|.....Y|A.....|......",
        "......|.....A|A.....|......"
      ] },
      "collarSide": { "off": [0, 16], "rows": [
        "......|......|...K..|......",
        "......|......|...K..|......"
      ] }
    }
  },
  "withers": {
    "colors": {
      "o": "#1a1420", "S": "#f0c8a8", "G": "#fadcc4", "s": "#d0a486", "d": "#ac8268", "p": "#eca290",
      "E": "#3a2a22", "e": "#efe8dc", "M": "#a85e56", "m": "#f0c8a8", "b": "#4a3222", "H": "#6a4a32",
      "h": "#4a3222", "k": "#8e6a48", "P": "#26262c", "Q": "#46464e", "R": "#5a6070", "q": "#727a8c",
      "r": "#454a58", "v": "#30343e", "T": "#4c5262", "t": "#3c414e", "W": "#454a58", "K": "#5a6070",
      "U": "#5a6070", "L": "#3a4a6a", "N": "#2a3650", "F": "#e8e4dc", "f": "#b8b4ac", "X": "#e8e4dc"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#d0a486", "e": "#d0a486"},
    "parts": {
      "headFront": { "rows": [
        ".....|.oooo|oooo.|.....",
        "....o|oPPPP|PPPPo|o....",
        "...oP|okkkk|kkkko|Po...",
        "..oPk|kHHHk|kHHHk|kPo..",
        "..oPH|HHHHH|HHHHH|HPo..",
        "..oPH|HSHHS|GHHSH|HPo..",
        ".oQPS|bbbSS|SSbbb|SPQo.",
        "oQQPS|eESSS|SSSEe|SPQQo",
        "oQQPS|ssSSS|SSSss|SPQQo",
        ".oQPS|SSSSs|dSSSS|SPQo.",
        ".osSp|SSSSS|SSSSS|pSso.",
        "..osS|SSSMM|MMSSS|Sso..",
        "..osS|SSSmm|mmSSS|Sso..",
        "...os|SSSSS|SSSSS|so...",
        "....o|ossss|sssso|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|oPPPH|HHHoo|.....",
        "....o|kkPHH|HHHHH|o....",
        "...ok|HHPHH|HHHHH|Ho...",
        "..okH|HHPHH|HHHHH|HSo..",
        "..oHH|HHPHH|HhHSG|GSSo.",
        ".okHH|HQQQh|SSSSS|bbSo.",
        ".okHH|QQPQQ|SSSSS|SeEo.",
        ".ohHH|QQPQQ|SSSSS|SSSSo",
        "..ohH|hQQQS|SSSSS|SSdo.",
        "...oh|hsSSS|SSSSS|SSo..",
        "...oh|sSSSS|SSSSS|MSo..",
        "....o|sSSSS|SSSSm|So...",
        ".....|osSSS|SSSSS|o....",
        ".....|.ossS|SSSss|o....",
        ".....|..ooo|ooooo|....."
      ] },
      "collarFront": { "off": [0, 16], "rows": [
        "......|....X.|.X....|......",
        "......|....X.|.X....|......",
        "......|....X.|.X....|......"
      ] }
    }
  },
  "jesus": {
    "colors": {
      "o": "#1a1420", "E": "#2a2020", "e": "#efe8dc", "S": "#d4a07a", "G": "#e1bca2", "s": "#b68a69",
      "d": "#947055", "p": "#d38c6c", "H": "#4a3224", "h": "#322218", "k": "#725f54", "b": "#322218",
      "B": "#4a3224", "n": "#2e1e14", "M": "#6a2a22", "m": "#4a3224", "R": "#e6dcc8", "q": "#eae1d0",
      "r": "#bdb4a4", "v": "#8f887c", "T": "#a8402e", "t": "#863325", "W": "#e6dcc8", "w": "#b8b0a0",
      "Z": "#8a3428", "z": "#61241c", "J": "#c8904a", "j": "#8c6534", "y": "#6e4f29", "F": "#7a5232",
      "f": "#8e6c51"
    },
    "base": "_robe",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#b68a69", "e": "#b68a69"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|kkkoo|.....",
        "....o|kkHHH|HHHkk|o....",
        "...ok|HHHHk|kHHHH|ko...",
        "..okH|HHHkS|SkHHH|Hko..",
        "..oHH|HkSSG|GSSkH|HHo..",
        ".oHHH|bbbSS|SSbbb|HHHo.",
        ".oHHS|eESSS|SSSEe|SHHo.",
        "oHHHS|ssSSS|SSSss|SHHHo",
        "oHHhS|SSSSs|dSSSS|ShHHo",
        "oHHBS|pSSSS|SSSSp|SBHHo",
        "oHhBB|nBBBB|BBBBn|BBhHo",
        "oHhBB|BBBMM|MMBBB|BBhHo",
        "oHhoB|BBBmm|mmBBB|BohHo",
        ".ohho|BkBBB|BBBkB|ohho.",
        ".ohho|oBBBB|BBBBo|ohho.",
        "..oo.|.oBBB|BBBo.|.oo..",
        ".....|..ooo|ooo..|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|kkkoo|.....",
        "....o|kkHHH|HHHkk|o....",
        "...ok|HHHHH|HHHHH|ko...",
        "..okH|HHHHH|HHHHH|HSSo.",
        "..oHH|HHHHH|HHSSG|GSSo.",
        ".oHHH|HHHHh|SSSSb|bbSo.",
        ".oHHH|Hhsds|SSSSS|SeESo",
        "oHHHH|hssdd|SSSSS|SSSSo",
        "oHHHh|hssSS|SSSSS|SSdso",
        "oHHHh|BsSSS|SSSSB|BBo..",
        "oHHhh|BBSSS|SSBBB|BMo..",
        ".oHhh|BBBBS|SBBBB|mo...",
        ".oHho|BBkBB|BBBkB|o....",
        "..oho|oBBBB|kBBno|.....",
        "...o.|.onBB|BBno.|.....",
        ".....|..ooo|ooo..|....."
      ] }
    }
  },
  "buddha": {
    "colors": {
      "o": "#1a1420", "E": "#2a2020", "e": "#efe8dc", "S": "#d8a878", "G": "#e4c2a0", "s": "#ba9067",
      "d": "#977654", "p": "#d6926a", "H": "#2a2228", "h": "#1a1418", "k": "#4a4048", "b": "#2a2228",
      "M": "#9a5048", "m": "#d8a878", "R": "#d8822a", "q": "#dd9448", "r": "#b16b22", "v": "#86511a",
      "T": "#b8641c", "t": "#935016", "W": "#e8a048", "w": "#ba803a", "Z": "#a0441a", "z": "#703012",
      "J": "#4a3a30", "j": "#342922", "y": "#29201a", "F": "#d8a878", "f": "#deb58c"
    },
    "base": "_robe",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#b88a5c"},
    "parts": {
      "headFront": { "rows": [
        ".....|...oo|oo...|.....",
        ".....|..okH|kHo..|.....",
        ".....|ookHk|HkHoo|.....",
        "....o|kHkHk|HkHkH|o....",
        "...oH|kHkHk|HkHkH|ko...",
        "..okH|kHkHk|HkHkH|kHo..",
        "..oHk|SSSGG|GGSSS|kHo..",
        ".osHS|bbSSS|SSSbb|SHso.",
        "osSSS|SSSSS|SSSSS|SSSso",
        "osSsS|sEESS|SSEEs|SsSso",
        "osSsS|SSSSs|dSSSS|SsSso",
        ".osSp|SSSSS|SSSSS|pSso.",
        ".osSS|SSMSS|SSMSS|SSso.",
        "..osS|SSSMM|MMSSS|Sso..",
        "...os|SSSSS|SSSSS|so...",
        "....o|ossss|sssso|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|...oo|o....|.....",
        ".....|..okH|ko...|.....",
        ".....|ookHk|Hkoo.|.....",
        "....o|kHkHk|HkHko|.....",
        "...ok|HkHkH|kHkHk|o....",
        "..okH|kHkHk|HkHSG|So...",
        "..oHk|HkHkH|kSSSS|GSo..",
        "..okH|kHkHh|SSSSb|bSo..",
        "..osS|ssSSs|SSSSS|bSSo.",
        "..osS|sdsSS|SSSSE|ESSSo",
        "..osS|sdsSS|SSSSS|SSdso",
        "...os|sssSS|SSSSS|SSSo.",
        "...os|sSSSS|SSSSS|SMo..",
        "....o|sSSSS|SSSSM|So...",
        ".....|osSSS|SSSSS|o....",
        ".....|.ossS|SSSso|.....",
        ".....|..ooo|oooo.|....."
      ] }
    }
  },
  "seneca": {
    "colors": {
      "o": "#1a1420", "E": "#2a2020", "e": "#efe8dc", "S": "#e0b090", "G": "#e9c8b1", "s": "#c1977c",
      "d": "#9d7b65", "p": "#dc987c", "H": "#3a3028", "h": "#27211b", "k": "#655e57", "b": "#27211b",
      "M": "#8a4a3e", "m": "#e0b090", "R": "#e8e0cc", "q": "#ebe4d3", "r": "#beb8a7", "v": "#908b7e",
      "T": "#6a2a5a", "t": "#552248", "W": "#eae3d1", "w": "#bbb6a7", "Z": "#6a2a5a", "z": "#4a1d3f",
      "J": "#e8d8a8", "j": "#a29776", "y": "#80775c", "F": "#6a4a30", "f": "#80654f"
    },
    "base": "_robe",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#c1977c", "e": "#c1977c"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ooSGG|GSSoo|.....",
        "....o|SSGGS|SSSSS|o....",
        "...oS|GGSSS|SSSSS|so...",
        "..okS|SSSSS|SSSSS|sko..",
        "..oHk|SSSSS|SSSSS|kHo..",
        ".oHHS|bbbSS|SSbbb|SHHo.",
        "oSHHS|eESSS|SSSEe|SHHSo",
        "osSHS|ssSSS|SSSss|SHSso",
        "osSSS|SSSSs|dSSSS|SSSso",
        ".osSp|SSSSS|SSSSS|pSso.",
        ".osSS|SSSMM|MMSSS|SSso.",
        ".osSs|SSSmm|mmSSS|sSso.",
        "..osS|sSSSS|SSSSs|Sso..",
        "...os|SssSS|SSssS|so...",
        "....o|ossss|sssso|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ooSSG|GGSoo|.....",
        "....o|SSSSS|GGGSS|o....",
        "...oS|SSSSS|SGGSS|So...",
        "..okS|SSSSS|SSSSS|SSo..",
        "..oHk|SSSSS|SSSSS|SSo..",
        ".oHHH|SSSSS|SSSSb|bbSo.",
        ".oHHH|Hsdss|SSSSS|SeESo",
        ".ohHH|ssddS|SSSSS|SssSo",
        "..ohH|hssSS|SSSSS|SSdso",
        "..ohs|SSSSS|SSSSS|SSso.",
        "...os|SSSSS|SSSSS|MMo..",
        "...os|SSSSS|SSSSS|sSo..",
        "....o|sSSSS|SSSSs|So...",
        ".....|ossSS|SSSss|so...",
        ".....|.oooo|ooooo|o...."
      ] }
    }
  },
  "leo": {
    "colors": {
      "o": "#1a1420", "E": "#2a2020", "e": "#efe8dc", "S": "#e6b898", "G": "#eecdb7", "s": "#c69e83",
      "d": "#a1816a", "p": "#e09e82", "H": "#8a8078", "h": "#5e5752", "k": "#a49c96", "b": "#5e5752",
      "M": "#9a5048", "m": "#e6b898", "C": "#fbfaf5", "c": "#d6d2c6", "X": "#e0b848", "x": "#a8822a",
      "R": "#f2efe6", "q": "#f4f1ea", "r": "#c6c4bd", "v": "#96948f", "T": "#e2ded2", "t": "#b5b2a8",
      "W": "#f2efe6", "w": "#c2bfb8", "Z": "#e8e4d8", "z": "#a2a097", "J": "#e0b848", "j": "#9d8132",
      "y": "#7b6528", "F": "#6a2a2a", "f": "#804a4a"
    },
    "base": "_robe",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#c69e83", "e": "#c69e83"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ooCCC|CCCoo|.....",
        "....o|CCCCC|CCCCc|o....",
        "...ok|HHHHH|HHHHH|ko...",
        "..okH|HSSSG|GSSSH|Hko..",
        "..oHS|SSSGG|GGSSS|SHo..",
        ".ohHS|bbbSS|SSbbb|SHho.",
        "osSHS|eESSS|SSSEe|SHSso",
        "osSSS|ssSSS|SSSss|SSSso",
        ".osSS|SSSSs|dSSSS|SSso.",
        ".osSp|SSSSS|SSSSS|pSso.",
        "..osS|SSMSS|SSMSS|Sso..",
        "..osS|SSSMM|MMSSS|Sso..",
        "...os|SSSSS|SSSSS|so...",
        "....o|ossss|sssso|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ooCCC|CCCoo|.....",
        "....o|CCCCC|CCCCc|o....",
        "...ok|HHHHH|HHHSS|So...",
        "..okH|HHHHH|HHSSS|SSSo.",
        "..oHH|HHHHH|HhSSG|GSSo.",
        ".okHH|HHHHh|SSSSS|bbSo.",
        ".okHH|Hhsds|SSSSS|SeESo",
        ".ohHH|hssdd|SSSSS|SSSSo",
        "..ohH|hssSS|SSSSS|SSdso",
        "...oh|hsSSS|SSSSS|SSo..",
        "...oh|sSSSS|SSSSS|MSo..",
        "....o|sSSSS|SSSSM|So...",
        ".....|osSSS|SSSSS|o....",
        ".....|.ossS|SSSss|o....",
        ".....|..ooo|ooooo|....."
      ] },
      "frontUpper": { "rows": [
        "......|...oTT|TTo...|......",
        "......|ooTTWW|WWTToo|......",
        "....oo|qqTTWo|oWTTRr|oo....",
        "...oqq|qRRTTX|XTTRRr|rro...",
        "..oqqq|RRRRXX|XXRRRR|rrro..",
        "..oqqR|RRRRRX|XRRRRR|Rrro..",
        ".oqqRR|oRRRRx|xRRRRo|RRrro.",
        ".oqqRR|oZZZZZ|ZZZZZo|RRrro.",
        ".oqRRR|ozzzzz|zzzzzo|RRRro.",
        "oqqRRR|RoRRRR|RRRRoR|RRRrro",
        "oqqqqq|qqqqqT|TqqqqR|RRRrro",
        "oqRRRR|RRRRTT|TTRRRR|RRRrro",
        "oqRRRR|RRRRtT|TtRRRR|RRrrro",
        "oqRRRR|RRRRRo|oRRRRR|Rrrrro",
        ".oqRRR|RRRRoy|voRRRR|rrrro.",
        ".oqqRR|RRRoyv|voRRRR|Rrro..",
        "..oqRR|RRrojJ|vorRRR|rro...",
        "...ooq|RRrojj|vorRRR|roo...",
        "....oq|RRrRoo|ooRrRR|ro....",
        "....oq|RRrRRR|RRRrRR|ro...."
      ] },
      "frontUpperGesture": { "rows": [
        "......|...oTT|TTo...|......",
        "......|ooTTWW|WWTToo|......",
        "....oo|qqTTWo|oWTTRr|oo....",
        "...oqq|qRRTTX|XTTRRr|rro...",
        "..oqqq|RRRRXX|XXRRRR|rrro..",
        "..oqqR|RRRRRX|XRRRRR|Rrro..",
        ".oqqRR|oRRRRx|xRRRRo|RRrro.",
        ".oqqRR|oZZZZZ|ZZZZZo|RRrro.",
        ".oqRRR|ozzzzz|zzzzzo|RRRro.",
        "oqqRRR|RoRRRR|RRRRoR|RRRrro",
        ".oqRRR|RRRRRo|TqqqqR|RRRrro",
        ".oqRRR|RRRRRo|TTRRRR|RRRrro",
        ".oqRRR|RRRRRo|TtRRRR|RRrrro",
        ".oqRRR|RRRRRR|oRRRRR|Rrrrro",
        ".oqRRR|RRRRoy|voRRRR|rrrro.",
        ".oqqRR|RRRoyv|voRRRR|Rrro..",
        "..oqRR|RRrojJ|vorRRR|rro...",
        "...ooq|RRrojj|vorRRR|roo...",
        "....oq|RRrRoo|ooRrRR|ro....",
        "....oq|RRrRRR|RRRrRR|ro...."
      ] }
    }
  },
  "kirk": {
    "colors": {
      "o": "#1a1420", "E": "#4a6680", "e": "#efe8dc", "S": "#efc4a6", "G": "#f4d6c1", "s": "#cea98f",
      "d": "#a78974", "p": "#e8988a", "H": "#5a3c2a", "h": "#3a261a", "k": "#7a5640", "b": "#3a261a",
      "M": "#a0524c", "m": "#e2a894", "R": "#f2f0ea", "q": "#ffffff", "r": "#cfccc4", "v": "#a8a49a",
      "T": "#222b46", "t": "#1c243a", "W": "#f2efe6", "K": "#e6b496", "U": "#444d67", "L": "#2a3048",
      "N": "#1e2436", "F": "#2a2420", "f": "#3e3630", "Y": "#d83a3a", "Z": "#3a5aa8", "X": "#1e1c22"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#cea98f", "e": "#cea98f"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        "....o|okkkk|kkkko|o....",
        "...ok|kkkkk|kkkkH|ko...",
        "..okH|HkHHH|HHHHk|Hko..",
        "..oHH|HHHHH|HHHHH|HHo..",
        ".ohhS|SSSGG|GGSSS|Shho.",
        ".ohSS|bbbSS|SSbbb|SSho.",
        "osSSS|eESSS|SSSEe|SSSso",
        "osSSS|ssSSS|SSSss|SSSso",
        "osSSp|SSSSs|dSSSS|pSSso",
        "osSpp|SSSSS|SSSSS|ppSso",
        ".osSS|SSMMM|MMMSS|SSso.",
        ".osSS|SSSmm|mmSSS|SSso.",
        "..osS|SSSSS|SSSSS|Sso..",
        "...os|sSSSS|SSSSs|so...",
        "....o|ossss|sssso|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        "....o|okkkk|kkkoo|.....",
        "...ok|kkkkk|kkkkk|o....",
        "..okH|HHHHH|HHHHk|Ho...",
        "..ohH|HHHHH|HHHSS|GSSo.",
        "..ohh|HHHHH|hSSSG|GSSo.",
        ".ohhh|HHhhS|SSSSb|bbSo.",
        ".ohhh|hSsds|SSSSS|SeEo.",
        ".ohhS|sssdd|SSSSS|SSSSo",
        "..osS|sssSS|SSSSp|pSdo.",
        "..osS|SsSSS|SSSpp|SSSo.",
        "...os|SSSSS|SSSSS|MSo..",
        "...os|SSSSS|SSSSm|So...",
        "....o|sSSSS|SSSSS|So...",
        ".....|ossSS|SSsso|.....",
        ".....|.oooo|oooo.|....."
      ] },
      "coatFront": { "rows": [
        "......|...oSS|SSo...|......",
        "......|.ooRss|ssRoo.|......",
        "....oo|qRRRRR|RRRRRr|oo....",
        "...oqq|RRRRRR|RRRRRR|rro...",
        "..oqqR|RRRRRR|RRRRRR|Rrro..",
        "..oqRR|oRRRRR|RRRRRo|RRro..",
        "..oSSS|oRXXRX|XRXXRo|SSSo..",
        "..oSSs|oRXRXX|XXRXRo|SSso..",
        "..oSSs|oRRRRR|RRRRRo|SSso..",
        "..oSSs|oRRRRR|RRRRRo|SSso..",
        "..oSSs|oRRRRR|RRRRRo|Ssso..",
        "..oSSs|oRRRRR|RRRRro|Ssso..",
        "..oGSS|oRRRRR|RRRrro|SSso..",
        "..oSSs|oRRRRR|RRRrro|Ssso..",
        "...ooo|oRRRRR|RRrrro|ooo...",
        "......|oLLLLL|LLLLLo|......"
      ] },
      "coatFrontGesture": { "rows": [
        "......|...oSS|SSo...|......",
        "......|.ooRss|ssRoo.|......",
        "....oo|qRRRRR|RRRRRr|oo....",
        "...oqq|RRRRRR|RRRRRR|rro...",
        "......|RRRRRR|RRRRRR|Rrro..",
        "......|oRRRRR|RRRRRo|RRro..",
        "......|oRXXRX|XRXXRo|SSSo..",
        "......|oRXRXX|XXRXRo|SSso..",
        "......|oRRRRR|RRRRRo|SSso..",
        "......|oRRRRR|RRRRRo|SSso..",
        "......|oRRRRR|RRRRRo|Ssso..",
        "......|oRRRRR|RRRRro|Ssso..",
        "......|oRRRRR|RRRrro|SSso..",
        "......|oRRRRR|RRRrro|Ssso..",
        "......|oRRRRR|RRrrro|ooo...",
        "......|oLLLLL|LLLLLo|......"
      ] },
      "sideCoat": { "rows": [
        "......|....oS|So....|......",
        "......|..ooRs|Ro....|......",
        "......|.oqRRR|RRRo..|......",
        "......|oqRRRR|RRRo..|......",
        ".....o|qRRrrR|RRRo..|......",
        ".....o|qRrqqr|RRRo..|......",
        ".....o|qRoSSo|RRRo..|......",
        ".....o|qRoSSo|RRRo..|......",
        ".....o|qRoSso|RRRo..|......",
        ".....o|qRoSso|RRRo..|......",
        ".....o|qRoSso|RRRo..|......",
        ".....o|qRoGSo|RRRo..|......",
        ".....o|qRosso|RRRo..|......",
        "....oq|RRRooR|RRRo..|......",
        "...oqR|RRRRRR|RRro..|......",
        "...oLL|LLLLLL|LLLo..|......"
      ] },
      "armRaise": { "rows": [
        "...o...",
        "..oGo..",
        "..oSo..",
        ".oSSSo.",
        ".oSSso.",
        ".oSSso.",
        "oSSSSso",
        "oSSSSso",
        "oSSSso.",
        "oqRRro.",
        "oqRRo..",
        "oqRro..",
        ".ooo..."
      ] }
    }
  },
  "oppy": {
    "colors": {
      "o": "#1a1420", "E": "#3a4a5a", "e": "#efe8dc", "S": "#ebbca0", "G": "#f1d0bc", "s": "#caa28a",
      "d": "#a48470", "p": "#e4a188", "H": "#8a7c6e", "h": "#5a4e44", "k": "#b4aa9e", "b": "#5a4e44",
      "M": "#9a5a50", "m": "#ebbca0", "R": "#86a8cc", "q": "#97b4d3", "r": "#647e99", "v": "#435466",
      "T": "#a8c4e0", "t": "#647e99", "W": "#a8c4e0", "K": "#ebbca0", "U": "#eef2f6", "L": "#3a3a42",
      "N": "#2a2a30", "F": "#1a1214", "f": "#352e30"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#a48470", "e": "#a48470"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        "....o|okHkk|Hkkko|o....",
        "...ok|HkkHk|kHkHk|ko...",
        "...oH|kHHHk|HHkHH|Ho...",
        "..okH|HSSHG|GSHSS|Hko..",
        "..oHS|SSSGG|GGSSS|SHo..",
        "..ohS|bbbSS|SSbbb|Sho..",
        "..osd|eEdSS|SSdEe|dso..",
        "..osS|ssSSS|SSSss|Sso..",
        "..osS|SSSSs|dSSSS|Sso..",
        "..osS|SSSSs|dsSSS|Sso..",
        "..osS|SSSSS|SSSSS|Sso..",
        "...os|SSMMM|MMMSS|so...",
        "...os|SSSSm|mSSSS|so...",
        "....o|sSSSS|SSSSs|o....",
        "....o|ossSS|SSsso|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        "....o|okHkk|Hkkoo|.....",
        "...ok|HkkHk|kHkHk|o....",
        "...oH|kHHHk|HHkHS|So...",
        "...oH|HHHHH|HkSSG|GSSo.",
        "...oH|HHHHh|SSSSS|GSo..",
        "...oh|HHHhS|SSSSb|bbSo.",
        "...oh|hSsds|SSSSd|eESo.",
        "...oh|sssdd|SSSSS|SSSo.",
        "...os|sssSS|SSSSS|SSdso",
        "...os|SsSSS|SSSSS|Sddso",
        "....o|sSSSS|SSSSS|SSo..",
        "....o|sSSSS|SSSSS|MSo..",
        ".....|osSSS|SSSSm|So...",
        ".....|.osSS|SSSSS|o....",
        ".....|..oss|SSsso|.....",
        ".....|...oo|oooo.|....."
      ] },
      "coatFront": { "rows": [
        "......|...oWW|WWo...|......",
        "......|.ooWSS|SSWoo.|......",
        "....oo|qRWWsS|SsWWRr|oo....",
        "...oqq|RRRWWs|sWWRRR|rro...",
        "..oqqR|RRRRWr|rWRRRR|Rrro..",
        "..oqRR|oRRRRU|RRRRRo|RRro..",
        "..oqRR|oqRRRr|RRRRro|RRro..",
        "..oqRR|oqRRRU|RRRRro|RRro..",
        "..oqRR|oqRRRr|RRRRro|RRro..",
        "..oqRR|oqRRRU|RRRRro|RRro..",
        "..oqRR|oqRRRr|RRRRro|Rrro..",
        "..oWWW|oqRRRU|RRRRro|WWWo..",
        "..oGSS|oqRRRr|RRRrro|SSso..",
        "..oSSs|oqRRRU|RRRrro|Ssso..",
        "...ooo|oqRRRr|RRrrro|ooo...",
        "......|oNNNNN|NNNNNo|......"
      ] },
      "coatFrontGesture": { "rows": [
        "......|...oWW|WWo...|......",
        "......|.ooWSS|SSWoo.|......",
        "....oo|qRWWsS|SsWWRr|oo....",
        "...oqq|RRRWWs|sWWRRR|rro...",
        "......|RRRRWr|rWRRRR|Rrro..",
        "......|oRRRRU|RRRRRo|RRro..",
        "......|oqRRRr|RRRRro|RRro..",
        "......|oqRRRU|RRRRro|RRro..",
        "......|oqRRRr|RRRRro|RRro..",
        "......|oqRRRU|RRRRro|RRro..",
        "......|oqRRRr|RRRRro|Rrro..",
        "......|oqRRRU|RRRRro|WWWo..",
        "......|oqRRRr|RRRrro|SSso..",
        "......|oqRRRU|RRRrro|Ssso..",
        "......|oqRRRr|RRrrro|ooo...",
        "......|oNNNNN|NNNNNo|......"
      ] }
    }
  },
  "chesterton": {
    "colors": {
      "o": "#1a1420", "E": "#2a2020", "e": "#efe8dc", "S": "#eabca0", "G": "#f0d0bc", "s": "#c9a28a",
      "d": "#a48470", "p": "#e4a188", "H": "#6a5446", "h": "#483930", "k": "#8b7a6f", "b": "#483930",
      "B": "#5a463a", "n": "#3e3028", "g": "#5a4a3a", "M": "#8a4a44", "R": "#3a3430", "q": "#56504d",
      "r": "#2c2724", "v": "#1d1a18", "T": "#342f2b", "t": "#2c2724", "W": "#f2efe6", "K": "#7a2a2a",
      "U": "#56504d", "L": "#3a3430", "N": "#2c2724", "F": "#1a1214", "f": "#352e30"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#c9a28a", "e": "#c9a28a"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        "....o|okkkk|kkkko|o....",
        "...ok|HkHHk|HHkHH|ko...",
        "..okH|HHkHH|HkHHk|Hko..",
        "..oHk|HHHHH|HHHHH|kHo..",
        ".oHHH|SSSGG|GGSSS|HHHo.",
        ".oHHS|bbbSS|SSbbb|SHHo.",
        "oHHSg|eEggg|gggEe|gSHHo",
        "oHSSS|ssSSS|SSSss|SSSHo",
        "oSSSS|SSSSs|dSSSS|SSSSo",
        "oSSpS|SnBBB|BBBnS|SpSSo",
        "osSSS|BBBBn|nBBBB|SSSso",
        "osSSS|SSSMM|MMSSS|SSSso",
        ".osSS|SSSSS|SSSSS|SSso.",
        ".osSs|SSSSS|SSSSS|sSso.",
        "..oss|sSSSS|SSSSs|sso..",
        "...oo|ossss|sssso|oo...",
        ".....|ooooo|ooooo|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        "....o|okkkk|kkkoo|.....",
        "...ok|HkHHk|HHkHk|o....",
        "..okH|HHkHH|kHHkH|Ho...",
        "..oHk|HHHHk|HHHHS|SSSo.",
        ".oHHH|HHHHH|HhSSG|GSSo.",
        ".oHkH|HHHHh|SSSSS|bbSo.",
        ".oHHH|Hhsds|ggggg|gEgSo",
        ".okHH|hssdd|SSSSS|SSSSo",
        ".oHHh|hssSS|SSSSS|SSdso",
        "..oHh|sSSSS|SSSSn|BBBo.",
        "..osS|SSSSS|SSSSB|BBo..",
        "..osS|SSSSS|SSSSS|MSo..",
        "...os|SSSSS|SSSSS|So...",
        "....o|ssSSS|SSSSS|So...",
        ".....|ossSS|SSsso|.....",
        ".....|.oooo|oooo.|....."
      ] },
      "collarFront": { "off": [0, 17], "rows": [
        "......|...oKK|KKo...|......",
        "......|....oK|Ko....|......"
      ] }
    }
  },
  "kierkegaard": {
    "colors": {
      "o": "#1a1420", "E": "#2a2020", "e": "#efe8dc", "S": "#ecc4a8", "G": "#f2d6c2", "s": "#cba990",
      "d": "#a58976", "p": "#e5a78e", "H": "#7a5a40", "h": "#533d2c", "k": "#977e6a", "b": "#533d2c",
      "M": "#9a5a4a", "m": "#ecc4a8", "R": "#2a2a34", "q": "#484850", "r": "#202027", "v": "#15151a",
      "T": "#26262f", "t": "#202027", "W": "#f2efe6", "K": "#141218", "U": "#484850", "L": "#2a2a34",
      "N": "#202027", "F": "#1a1214", "f": "#352e30"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#cba990", "e": "#cba990"},
    "parts": {
      "headFront": { "rows": [
        ".....|.oooo|ooo..|.....",
        "....o|okkkk|kkkoo|.....",
        "...ok|kkHHH|HHkkk|o....",
        "..okH|HHHHH|HHHHH|ko...",
        "..oHH|HHHHH|HHHHH|Hko..",
        "..oHH|HHSSG|GSSHH|HHo..",
        "..ohH|SSSGG|GSSSS|Hho..",
        "..ohS|bbbSS|SSbbb|Sho..",
        "..osS|eESSS|SSSEe|Sso..",
        "..osS|ssSSS|SSSss|Sso..",
        "...os|SSSSs|dSSSS|so...",
        "...os|SSSSS|SSSSS|so...",
        "...os|SSSMM|MMSSS|so...",
        "....o|sSSSm|mSSSs|o....",
        "....o|ssSSS|SSSss|o....",
        ".....|ooosS|Ssooo|.....",
        ".....|...oo|oo...|....."
      ] },
      "headSide": { "rows": [
        ".....|...oo|ooo..|.....",
        "....o|okkkk|kkkoo|.....",
        "...ok|kHHHH|Hkkkk|o....",
        "..okH|HHHHH|HHHHH|ko...",
        "..oHH|HHHHH|HHHHH|Ho...",
        "..oHH|HHHHH|HHSSG|o....",
        "..ohH|HHHHh|SSSSS|GSo..",
        "..ohH|HHHhS|SSSSb|bbSo.",
        "...oH|Hhsds|SSSSS|SeESo",
        "...oh|hssdd|SSSSS|SSSSo",
        "....o|hssSS|SSSSS|SSdso",
        "....o|ssSSS|SSSSS|SSo..",
        "....o|sSSSS|SSSSS|Mo...",
        ".....|osSSS|SSSSm|o....",
        ".....|.osSS|SSSSS|o....",
        ".....|..oss|SSSso|.....",
        ".....|...oo|oooo.|....."
      ] },
      "collarFront": { "off": [0, 15], "rows": [
        "......|..oWWo|oWWo..|......",
        "......|..oWKK|KKWo..|......",
        "......|...oKK|KKo...|......"
      ] },
      "collarSide": { "off": [0, 15], "rows": [
        "......|....oW|Wo....|......",
        "......|.....o|WKo...|......"
      ] }
    }
  },
  "gaines": {
    "colors": {
      "o": "#1a1420", "E": "#1e1412", "e": "#efe8dc", "S": "#a46c48", "G": "#bf987f", "s": "#8d5d3e",
      "d": "#734c32", "p": "#af6546", "H": "#1e1818", "h": "#0e0a0a", "k": "#2e2626", "b": "#140e0e",
      "B": "#4a3226", "n": "#2a1c16", "M": "#5a2420", "X": "#f4efe6", "x": "#9a9aa0", "Y": "#e04050",
      "R": "#1c1c20", "q": "#3c3c3f", "r": "#151518", "v": "#0e0e10", "T": "#19191d", "t": "#151518",
      "W": "#f2efe6", "K": "#1e1e22", "U": "#3c3c3f", "L": "#1c1c20", "N": "#151518", "F": "#ececec",
      "f": "#eeeeee"
    },
    "base": "_coat",
    "talk": {"M": "#2a1010", "m": "#4a1e1a"},
    "blink": {"E": "#8d5d3e", "e": "#8d5d3e"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|oohhh|hhhoo|.....",
        "....o|hHHHH|HHHHh|o....",
        "...oh|HHHHH|HHHHH|ho...",
        "..ohH|HHHHH|HHHHH|Hho..",
        "..ohH|SSSGG|GGSSS|Hho..",
        ".osHS|bbbSS|SSbbb|SHso.",
        "osSSS|eESSS|SSSEe|SSSso",
        "osSSS|ssSSS|SSSss|SSSso",
        ".osSS|SSSSs|dSSSS|SSso.",
        ".oBSS|SnnBB|BBnnS|SSBo.",
        ".oBBS|SMXXX|XXXMS|SBBo.",
        "..oBB|SSMMM|MMMSS|BBo..",
        "..oBB|BSSnn|nnSSB|BBo..",
        "...oB|BBBnn|nnBBB|Bo...",
        "....o|oBBBB|BBBBo|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|oohhh|hhhoo|.....",
        "....o|hHHHH|HHHHh|o....",
        "...oh|HHHHH|HHHHH|ho...",
        "..ohH|HHHHH|HHHHS|SSo..",
        "..ohH|HHHHH|HhSSG|GSSo.",
        ".ohHH|HHHHh|SSSSb|bbSo.",
        ".ohHH|hsdds|SSSSS|SeEo.",
        ".ohHB|sssdd|SSSSS|SSSSo",
        "..oBB|SssSS|SSSSS|SSdo.",
        "..oBB|BSSSS|SSSSn|nSo..",
        "..oBB|BBSSS|SSSBS|MXo..",
        "...oB|BBBBS|SSnnM|Mo...",
        "....o|BBBnB|BBBBB|Bo...",
        ".....|oBBBB|BBBoo|.....",
        ".....|.oooo|ooo..|....."
      ] },
      "coatFront": { "rows": [
        "......|...oSS|SSo...|......",
        "......|.ooRss|ssRoo.|......",
        "....oo|qRRRRR|RRRRRr|oo....",
        "...oqq|RRRRRR|RRRRRR|rro...",
        "..oqqR|RRRRRR|RRRRRR|Rrro..",
        "..oqRR|oRRRRR|RRRRRo|RRro..",
        "..oSSS|oRXXXY|XXXRRo|SSSo..",
        "..oSSs|oRRxxx|xxRRRo|SSso..",
        "..oSSs|oRRRRR|RRRRRo|SSso..",
        "..oSSs|oRRRRR|RRRRRo|SSso..",
        "..oSSs|oRRRRR|RRRRRo|Ssso..",
        "..oSSs|oRRRRR|RRRRro|Ssso..",
        "..oGSS|oRRRRR|RRRrro|SSso..",
        "..oSSs|oRRRRR|RRRrro|Ssso..",
        "...ooo|oRRRRR|RRrrro|ooo...",
        "......|oLLLLL|LLLLLo|......"
      ] },
      "coatFrontGesture": { "rows": [
        "......|...oSS|SSo...|......",
        "......|.ooRss|ssRoo.|......",
        "....oo|qRRRRR|RRRRRr|oo....",
        "...oqq|RRRRRR|RRRRRR|rro...",
        "......|RRRRRR|RRRRRR|Rrro..",
        "......|oRRRRR|RRRRRo|RRro..",
        "......|oRXXXY|XXXRRo|SSSo..",
        "......|oRRxxx|xxRRRo|SSso..",
        "......|oRRRRR|RRRRRo|SSso..",
        "......|oRRRRR|RRRRRo|SSso..",
        "......|oRRRRR|RRRRRo|Ssso..",
        "......|oRRRRR|RRRRro|Ssso..",
        "......|oRRRRR|RRRrro|SSso..",
        "......|oRRRRR|RRRrro|Ssso..",
        "......|oRRRRR|RRrrro|ooo...",
        "......|oLLLLL|LLLLLo|......"
      ] },
      "sideCoat": { "rows": [
        "......|....oS|So....|......",
        "......|..ooRs|Ro....|......",
        "......|.oqRRR|RRRo..|......",
        "......|oqRRRR|RRRo..|......",
        ".....o|qRRrrR|RRRo..|......",
        ".....o|qRrqqr|RRRo..|......",
        ".....o|qRoSSo|RRRo..|......",
        ".....o|qRoSSo|RRRo..|......",
        ".....o|qRoSso|RRRo..|......",
        ".....o|qRoSso|RRRo..|......",
        ".....o|qRoSso|RRRo..|......",
        ".....o|qRoGSo|RRRo..|......",
        ".....o|qRosso|RRRo..|......",
        "....oq|RRRooR|RRRo..|......",
        "...oqR|RRRRRR|RRro..|......",
        "...oLL|LLLLLL|LLLo..|......"
      ] },
      "armRaise": { "rows": [
        "...o...",
        "..oGo..",
        "..oSo..",
        ".oSSSo.",
        ".oSSso.",
        ".oSSso.",
        "oSSSSso",
        "oSSSSso",
        "oSSSso.",
        "oqRRro.",
        "oqRRo..",
        "oqRro..",
        ".ooo..."
      ] }
    }
  },
  "camus": {
    "colors": {
      "o": "#1a1420", "E": "#2a2020", "e": "#efe8dc", "S": "#e4b08c", "G": "#ecc8ae", "s": "#c49778",
      "d": "#a07b62", "p": "#df9879", "H": "#2a2220", "h": "#1d1716", "k": "#595351", "b": "#1d1716",
      "M": "#8a4a40", "m": "#e4b08c", "R": "#a8946a", "q": "#b4a37f", "r": "#7e6f50", "v": "#544a35",
      "T": "#97855f", "t": "#7e6f50", "W": "#f2efe6", "K": "#2a2a2e", "U": "#b4a37f", "L": "#3a3a40",
      "N": "#2c2c30", "F": "#1a1214", "f": "#352e30"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#c49778", "e": "#c49778"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|kkkoo|.....",
        "....o|kkHkk|HkkHk|o....",
        "...ok|HHkHH|kHHkH|ko...",
        "..okH|HHHHH|HHHHH|Hko..",
        "..oHH|SSSGG|GGSSS|HHo..",
        ".ohHS|bbbSS|SSbbb|SHho.",
        "osSHS|eESSS|SSSEe|SHSso",
        "osSSS|ssSSS|SSSss|SSSso",
        ".osSS|SSSSs|dSSSS|SSso.",
        ".osSp|SSSSS|SSSSS|pSso.",
        "..osS|SSSMM|MMSSS|Sso..",
        "..osS|SSSmm|mmSSS|Sso..",
        "...os|SSSSS|SSSSS|so...",
        "....o|ossss|sssso|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|kkkoo|.....",
        "....o|kkHHH|HHkkk|o....",
        "...ok|HHHHH|HHHHH|ko...",
        "..okH|HHHHH|HHHHH|Ho...",
        "..oHH|HHHHH|HhSSG|GSSo.",
        ".okHH|HHHHh|SSSSS|bbSo.",
        ".okHH|Hhsds|SSSSS|SeESo",
        ".ohHH|hssdd|SSSSS|SSSSo",
        "..ohH|hssSS|SSSSS|SSdso",
        "...oh|hsSSS|SSSSS|SSo..",
        "...oh|sSSSS|SSSSS|Mo...",
        "....o|sSSSS|SSSSm|So...",
        ".....|osSSS|SSSSS|So...",
        ".....|.ossS|SSSso|.....",
        ".....|..ooo|oooo.|....."
      ] },
      "collarFront": { "off": [0, 16], "rows": [
        "......|.....K|K.....|......",
        "......|.....K|K.....|......"
      ] }
    }
  },
  "sartre": {
    "colors": {
      "o": "#1a1420", "E": "#2a2020", "e": "#efe8dc", "S": "#e8bc9c", "G": "#efd0ba", "s": "#c8a286",
      "d": "#a2846d", "p": "#e2a185", "H": "#3a3430", "h": "#272321", "k": "#65615e", "b": "#272321",
      "g": "#1e1a1e", "P": "#6a4a30", "Q": "#3e2a1c", "M": "#8a4a44", "m": "#e8bc9c", "R": "#4a4a50",
      "q": "#636368", "r": "#38383c", "v": "#252528", "T": "#434348", "t": "#38383c", "W": "#f2efe6",
      "K": "#1e1e22", "U": "#636368", "L": "#3a3a40", "N": "#2c2c30", "F": "#1a1214", "f": "#352e30"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#c8a286", "e": "#c8a286"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|kkkoo|.....",
        "....o|kkHHH|HHHkk|o....",
        "...ok|HHHHH|HHHHH|ko...",
        "..okH|HSSGG|GGSSH|Hko..",
        "..oHS|bbbSS|SSbbb|SHo..",
        ".ohHg|ggggS|Sgggg|gHho.",
        "osSSg|EeegS|SgeEe|gSSso",
        "osSSg|ggggs|dgggg|gSSso",
        ".osSS|SSSSs|dSSSS|SSso.",
        ".osSp|SSSSS|SSSSS|pSso.",
        "..osS|SSSMM|MMSSS|Sso..",
        "..osS|SSSmm|mPPPP|QQo..",
        "...os|SSSSS|SSSSo|QQo..",
        "....o|ossss|sssso|oo...",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|kkkoo|.....",
        "....o|kkHHH|HHkkk|o....",
        "...ok|HHHHH|HHHHH|ko...",
        "..okH|HHHHH|HHHHS|SSo..",
        "..oHH|HHHHH|HhSSG|GSSo.",
        ".okHH|HHHHh|SSSSb|bbSo.",
        ".okHH|Hhsds|ggggg|gEgSo",
        ".ohHH|hssdd|SSSSS|SSSSo",
        "..ohH|hssSS|SSSSS|SSdso",
        "...oh|hsSSS|SSSSS|SSo..",
        "...oh|sSSSS|SSSSS|MPPQo",
        "....o|sSSSS|SSSSm|oQQo.",
        ".....|osSSS|SSSSS|o.oo.",
        ".....|.ossS|SSSso|oo...",
        ".....|..ooo|ooooo|....."
      ] },
      "collarFront": { "off": [0, 16], "rows": [
        "......|.....K|K.....|......",
        "......|.....K|K.....|......"
      ] }
    }
  },
  "hume": {
    "colors": {
      "o": "#1a1420", "E": "#2a2020", "e": "#efe8dc", "S": "#ecbca0", "G": "#f2d0bc", "s": "#cba28a",
      "d": "#a58470", "p": "#e5a188", "H": "#e8e4dc", "h": "#bcb6ac", "k": "#fbf9f4", "b": "#8a7a6a",
      "M": "#9a5048", "m": "#d89a88", "R": "#b8323a", "q": "#c24f56", "r": "#8a262c", "v": "#5c191d",
      "T": "#d8b048", "t": "#a88028", "W": "#f2efe6", "K": "#f6f2ea", "U": "#e8c860", "L": "#b8323a",
      "N": "#8a262c", "F": "#1a1214", "f": "#352e30"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#cba28a", "e": "#cba28a"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|kkkoo|.....",
        "....o|kkHHS|SHHkk|o....",
        "...ok|HHSSG|GSSHH|ko...",
        "..okH|SSSGG|GGSSS|Hko..",
        "..oHH|SSSSS|SSSSS|HHo..",
        ".okhS|bbbSS|SSbbb|Shko.",
        "okHkS|eESSS|SSSEe|SkHko",
        "ohHhS|ssSSS|SSSss|ShHho",
        "okHkS|SSSSs|dSSSS|SkHko",
        "ohHhp|SSSSS|SSSSS|phHho",
        ".ohSS|SSSMM|MMSSS|SSho.",
        ".osSS|SSSmm|mmSSS|SSso.",
        ".osSS|SSSSS|SSSSS|SSso.",
        "..osS|sSSSS|SSSSs|Sso..",
        "...os|SssSS|SSssS|so...",
        "....o|ossss|sssso|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|kkSoo|.....",
        "....o|kkHHH|SSGGS|o....",
        "...ok|HHHHS|SSSSG|So...",
        "..okH|HHHHS|SSSSS|SSo..",
        "..oHk|HHHhS|SSSSG|GSSo.",
        ".okHk|HkhSS|SSSSb|bbSo.",
        ".ohHh|kHsds|SSSSS|SeEo.",
        ".okHk|hssdd|SSSSS|SssSo",
        ".ohHh|kssSS|SSSSS|SSdso",
        "..okH|ssSSS|SSSSS|SSSo.",
        "..ohH|sSSSS|SSSSS|MSo..",
        "...oh|sSSSS|SSSSm|So...",
        "...os|SSSSS|SSSSS|So...",
        "....o|ssSSS|SSSSs|so...",
        ".....|ossss|sssoo|.....",
        ".....|.oooo|ooo..|....."
      ] },
      "collarFront": { "off": [0, 16], "rows": [
        "......|....KK|KK....|......",
        "......|....KK|KK....|......",
        "......|.....K|K.....|......"
      ] }
    }
  },
  "spinoza": {
    "colors": {
      "o": "#1a1420", "E": "#2a2020", "e": "#efe8dc", "S": "#dcae8c", "G": "#e6c6ae", "s": "#bd9678",
      "d": "#9a7a62", "p": "#d99679", "H": "#3a2a24", "h": "#271d18", "k": "#655954", "b": "#271d18",
      "n": "#2a1e1a", "M": "#8a4a40", "m": "#c88a78", "R": "#24242a", "q": "#434348", "r": "#1b1b20",
      "v": "#121215", "T": "#202026", "t": "#1b1b20", "W": "#f2efe6", "K": "#f2efe6", "U": "#434348",
      "L": "#24242a", "N": "#1b1b20", "F": "#1a1214", "f": "#352e30"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#bd9678", "e": "#bd9678"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|kkkoo|.....",
        "....o|kHkHH|HHkHk|o....",
        "...ok|HHHkH|HkHHH|ko...",
        "..okH|HkHHH|HHHkH|Hko..",
        "..oHH|HSSGG|GGSSH|HHo..",
        ".oHkH|bbbSS|SSbbb|HkHo.",
        ".oHHS|eESSS|SSSEe|SHHo.",
        "oHkHS|ssSSS|SSSss|SHkHo",
        "oHHkS|SSSSs|dSSSS|SkHHo",
        "oHkHS|SSnnn|nnnSS|SHkHo",
        "oHHkS|SSSMM|MMSSS|SkHHo",
        "oHkho|sSSmm|mmSSs|ohkHo",
        "oHHkH|osSSS|SSSso|HkHHo",
        ".oHkH|Hoooo|ooooH|HkHo.",
        "..ooo|o....|....o|ooo.."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|kkkoo|.....",
        "....o|kHkHk|HkHkk|o....",
        "...ok|HHkHH|kHHkH|Ho...",
        "..okH|HkHHk|HHHkS|SSo..",
        "..oHk|HHkHH|HHSSG|GSSo.",
        ".oHHk|HkHHh|SSSSS|bbSo.",
        ".oHkH|Hhsds|SSSSS|eESSo",
        "oHHHk|hssdd|SSSSS|SSSSo",
        "oHkHH|hssSS|SSSSS|SSdso",
        "oHHkH|hsSSS|SSSSn|nnSo.",
        "oHkHH|HsSSS|SSSSS|MSo..",
        "oHHkH|HosSS|SSSSm|So...",
        ".oHHk|HHosS|SSSSS|o....",
        "..oHH|HHoos|SSsso|.....",
        "...oo|ooo.o|oooo.|....."
      ] },
      "collarFront": { "off": [0, 15], "rows": [
        "......|..oKKK|KKKo..|......",
        "......|..oKKK|KKKo..|......",
        "......|...oKK|KKo...|......"
      ] },
      "collarSide": { "off": [0, 15], "rows": [
        "......|....oK|Ko....|......",
        "......|.....o|KKo...|......"
      ] }
    }
  },
  "descartes": {
    "colors": {
      "o": "#1a1420", "E": "#2a2020", "e": "#efe8dc", "S": "#e4b494", "G": "#eccab4", "s": "#c49b7f",
      "d": "#a07e68", "p": "#df9b7f", "H": "#241c1c", "h": "#181313", "k": "#544e4e", "b": "#181313",
      "B": "#2a2020", "n": "#1a1414", "M": "#7a3a34", "m": "#e4b494", "R": "#1e1e24", "q": "#3e3e43",
      "r": "#16161b", "v": "#0f0f12", "T": "#1b1b20", "t": "#16161b", "W": "#f2efe6", "K": "#f2efe6",
      "U": "#3e3e43", "L": "#1e1e24", "N": "#16161b", "F": "#1a1214", "f": "#352e30"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#c49b7f", "e": "#c49b7f"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookHk|kHkoo|.....",
        "....o|kHHHS|SHHHk|o....",
        "...ok|HHHSG|GSHHH|ko...",
        "..okH|HHSSG|GSSHH|Hko..",
        "..oHH|SSSSS|SSSSS|HHo..",
        ".oHHb|bbbbS|Sbbbb|bHHo.",
        ".oHHS|eESSS|SSSEe|SHHo.",
        "oHHhS|ssSSS|SSSss|ShHHo",
        "oHkHS|SSSSs|dSSSS|SHkHo",
        "oHHhS|SnBBB|BBBnS|ShHHo",
        "oHkhS|SBSMM|MMSBS|ShkHo",
        "oHHho|sSSSB|BSSSs|ohHHo",
        "oHkHH|osSSB|BSSso|HHkHo",
        ".oHHH|Hoooo|ooooH|HHHo.",
        "..ooo|o....|....o|ooo.."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|kkSoo|.....",
        "....o|kHHHH|HSSGo|.....",
        "...ok|HHHHH|HSSSG|o....",
        "..okH|HHHHH|HSSSS|So...",
        "..oHk|HHHHH|HhSSG|GSo..",
        ".oHHk|HHHHh|SSSSb|bbSo.",
        ".oHkH|Hhsds|SSSSS|SeESo",
        "oHHHk|hssdd|SSSSS|SssSo",
        "oHkHH|hssSS|SSSSS|SSdso",
        "oHHkH|hsSSS|SSSSn|BBSo.",
        "oHkHH|HsSSS|SSSSS|BMo..",
        "oHHkH|HosSS|SSSSB|So...",
        ".oHHk|HHosS|SSSSB|o....",
        "..oHH|HHoos|SSsso|.....",
        "...oo|ooo.o|oooo.|....."
      ] },
      "collarFront": { "off": [0, 15], "rows": [
        "......|.oKKKK|KKKKo.|......",
        "......|.oKKKK|KKKKo.|......",
        "......|..oKKK|KKKo..|......"
      ] },
      "collarSide": { "off": [0, 15], "rows": [
        "......|....oK|KKo...|......",
        "......|.....o|KKKo..|......"
      ] }
    }
  },
  "watts": {
    "colors": {
      "o": "#1a1420", "E": "#2a2020", "e": "#efe8dc", "S": "#e6b494", "G": "#eecab4", "s": "#c69b7f",
      "d": "#a17e68", "p": "#e09b7f", "H": "#c4c0b8", "h": "#8a8680", "k": "#e6e4de", "b": "#4a4440",
      "x": "#5a524a", "B": "#b8b4ac", "n": "#8a8680", "M": "#5a2a26", "X": "#f4f0e6", "R": "#2a2a3a",
      "q": "#484856", "r": "#222230", "v": "#1a1a24", "T": "#16141c", "t": "#121016", "W": "#d8d0c0",
      "w": "#ada69a", "Z": "#6a6a74", "z": "#4a4a51", "J": "#e8e2d4", "j": "#a29e94", "y": "#807c75",
      "F": "#6a4a30", "f": "#80654f"
    },
    "base": "_robe",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#c69b7f"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        "....o|okkkk|kkkko|o....",
        "...ok|kHHHk|kHHHk|ko...",
        "..okH|HHSSG|GSSHH|Hko..",
        "..oHH|SSSGG|GGSSS|HHo..",
        ".oHHH|SSSSS|SSSSS|HHHo.",
        ".oHkS|bbbSS|SSbbb|SkHo.",
        "oHHHS|EESSS|SSSEE|SHHHo",
        "oHkHS|ssSSS|SSSss|SHkHo",
        "oHHhS|SSSSs|dSSSS|ShHHo",
        "oHkhS|Sxxxx|xxxxS|ShkHo",
        "oHHhB|xMXXX|XXXMx|BhHHo",
        ".oHhB|BBMMM|MMMBB|BhHo.",
        ".oHhB|BBBBB|BBBBB|BhHo.",
        "..oho|BnBBB|BBBnB|oho..",
        "..oo.|oBBBB|BBBBo|.oo..",
        ".....|.oBBB|BBBo.|.....",
        ".....|..ooo|ooo..|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        "....o|okkkk|kkkoo|.....",
        "...ok|kHHHk|HHSGo|.....",
        "..okH|HHHHH|HSSGG|o....",
        ".okHH|HHHHH|SSSSS|SSo..",
        ".oHHk|HHHHH|hSSSS|GSo..",
        "oHkHH|HkHHh|SSSSb|bbbo.",
        "oHHkH|Hhsds|SSSSS|SEEo.",
        "oHkHH|hssdd|SSSSS|SSSSo",
        "oHHkH|hssSS|SSSSS|SSdso",
        "oHkHH|BsSSS|SSSSx|xxSo.",
        ".oHkH|BBSSS|SSSBx|XMo..",
        ".oHHk|BBBSS|SSBBB|Mo...",
        "..oHH|oBBBB|BBBBB|o....",
        "...oo|.oBBn|BBBBo|.....",
        ".....|..oBB|BBBo.|.....",
        ".....|...oo|ooo..|....."
      ] }
    }
  },
  "singer": {
    "colors": {
      "o": "#1a1420", "E": "#3a4a5a", "e": "#efe8dc", "S": "#ecbca0", "G": "#f2d0bc", "s": "#cba28a",
      "d": "#a58470", "p": "#e5a188", "H": "#e8e4dc", "h": "#b8b4ac", "k": "#f6f4f0", "b": "#a8a49c",
      "g": "#7a7a84", "M": "#9a5048", "m": "#d89a88", "R": "#7a3a5a", "q": "#8d5671", "r": "#5c2c44",
      "v": "#3d1d2d", "T": "#7a3a5a", "t": "#5c2c44", "W": "#b4cce4", "K": "#b4cce4", "U": "#7a3a5a",
      "L": "#5a5a60", "N": "#444448", "F": "#3a2a20", "f": "#52443b"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#cba28a", "e": "#cba28a"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ooSGG|GSSoo|.....",
        "....o|SSGGG|SSSSS|o....",
        "...oS|SGGSS|SSSSS|so...",
        "..okS|SSSSS|SSSSS|sko..",
        "..oHk|SSSSS|SSSSS|kHo..",
        ".oHHS|bbbSS|SSbbb|SHHo.",
        "ohHHg|eEgSS|SSgEe|gHHho",
        "osSHg|gggSs|dSggg|gHSso",
        ".osSS|SSSSs|dSSSS|SSso.",
        ".osSp|SSSSS|SSSSS|pSso.",
        "..osS|SMMMM|MMMMS|Sso..",
        "..osS|SSmmm|mmSSS|Sso..",
        "...os|SSSSS|SSSSS|so...",
        "....o|sSSSS|SSSSs|o....",
        ".....|ooooo|ooooo|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ooSSG|GGSoo|.....",
        "....o|SSSSS|GGGSS|o....",
        "...oS|SSSSS|SGGSS|So...",
        "..okS|SSSSS|SSSSS|SSSo.",
        "..oHk|SSSSS|SSSSS|SSo..",
        ".oHHH|SSSSS|SSSSb|bbSo.",
        ".oHHH|Hsdsg|ggggg|eEgSo",
        ".ohHH|ssddS|SSSSg|gSSSo",
        "..ohH|hssSS|SSSSS|SSdso",
        "...os|SSSSS|SSSSS|SSso.",
        "...os|SSSSS|SSSSM|Mo...",
        "...os|SSSSS|SSSSS|mSo..",
        "....o|sSSSS|SSSSs|So...",
        ".....|ossSS|SSSss|so...",
        ".....|.oooo|ooooo|o...."
      ] },
      "coatFront": { "rows": [
        "......|...oWW|WWo...|......",
        "......|.ooWWS|SWWoo.|......",
        "....oo|qRRWWs|sWWRRr|oo....",
        "...oqq|RRRRWW|WWRRRR|rro...",
        "..oqqR|RRRRRR|RRRRRR|Rrro..",
        "..oqRR|oRRRRR|RRRRRo|RRro..",
        "..oqRR|oqRRRR|RRRRro|RRro..",
        "..oqRR|oqRRRR|RRRRro|RRro..",
        "..oqRR|oqRRRR|RRRRro|RRro..",
        "..oqRR|oqRRRR|RRRRro|RRro..",
        "..oqRR|oqRRRR|RRRRro|Rrro..",
        "..oWWW|oqRRRR|RRRRro|WWWo..",
        "..oGSS|oqRRRR|RRRrro|SSso..",
        "..oSSs|orrrrr|rrrrro|Ssso..",
        "...ooo|oLLLLL|LLLLLo|ooo...",
        "......|oNNNNN|NNNNNo|......"
      ] },
      "coatFrontGesture": { "rows": [
        "......|...oWW|WWo...|......",
        "......|.ooWWS|SWWoo.|......",
        "....oo|qRRWWs|sWWRRr|oo....",
        "...oqq|RRRRWW|WWRRRR|rro...",
        "......|RRRRRR|RRRRRR|Rrro..",
        "......|oRRRRR|RRRRRo|RRro..",
        "......|oqRRRR|RRRRro|RRro..",
        "......|oqRRRR|RRRRro|RRro..",
        "......|oqRRRR|RRRRro|RRro..",
        "......|oqRRRR|RRRRro|RRro..",
        "......|oqRRRR|RRRRro|Rrro..",
        "......|oqRRRR|RRRRro|WWWo..",
        "......|oqRRRR|RRRrro|SSso..",
        "......|orrrrr|rrrrro|Ssso..",
        "......|oLLLLL|LLLLLo|ooo...",
        "......|oNNNNN|NNNNNo|......"
      ] },
      "collarSide": { "off": [0, 15], "rows": [
        "......|....oW|Wo....|......"
      ] }
    }
  },
  "vance": {
    "colors": {
      "o": "#1a1420", "E": "#3a5a8a", "e": "#efe8dc", "S": "#e4b494", "G": "#eccab4", "s": "#c49b7f",
      "d": "#a07e68", "p": "#df9b7f", "H": "#3a2a20", "h": "#22180f", "k": "#5a4434", "b": "#2a1e16",
      "B": "#4e3424", "n": "#36241a", "M": "#7a3a34", "X": "#f4efe6", "R": "#1e2a44", "q": "#3e485e",
      "r": "#162033", "v": "#0f1522", "T": "#1b263d", "t": "#162033", "W": "#f2efe6", "K": "#6a9ac8",
      "U": "#3e485e", "L": "#1e2a44", "N": "#162033", "F": "#1a1214", "f": "#352e30", "A": "#4a7aa8",
      "D": "#9ac0e0", "Y": "#d83a3a", "Z": "#3a5aa8"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#c49b7f", "e": "#c49b7f"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        "....o|okkkk|kkkoo|.....",
        "...ok|kkHkk|HHkkH|o....",
        "..okH|HHHHH|HHHHH|Ho...",
        "..oHH|HHHHH|HHHHH|HHo..",
        ".ohhH|SSSGG|GGSSS|Hhho.",
        "ohSSS|bbbSS|SSbbb|SSSho",
        "osSSS|eESSS|SSSEe|SSSso",
        "osSSS|ssSSS|SSSss|SSSso",
        "osBSp|SSSSs|dSSSS|pSBso",
        "oBBSS|BnnnB|BnnnB|SSBBo",
        "oBBBB|BnMMM|MMMnB|BBBBo",
        ".oBBB|BBnnn|nnnBB|BBBo.",
        ".oBBB|BBBBB|BBBBB|BBBo.",
        "..oBB|BBBnB|BnBBB|BBo..",
        "...oB|BBBBB|BBBBB|Bo...",
        "....o|ooooo|ooooo|o...."
      ] },
      "headSide": { "rows": [
        ".....|.oooo|oo...|.....",
        "....o|okkkk|kkoo.|.....",
        "...ok|kkHkk|kkkko|.....",
        "..okH|HHHHH|HHHkk|o....",
        "..ohH|HHHHH|HHHHk|Ho...",
        "..ohH|HHHHH|HHSSG|GSo..",
        ".ohhH|HHHHh|SSSSb|bbSo.",
        ".ohhH|Hhsds|SSSSS|SeESo",
        ".ohHB|sssdd|SSSSS|SSSSo",
        "..oBB|SssSS|SSSSS|SSdso",
        "..oBB|BBSSS|SSpnn|nSSo.",
        "..oBB|BBBSS|SSBBn|MBBo.",
        "..oBB|BBBBB|BBnnM|MBo..",
        "...oB|BBBnB|BBBBB|BBo..",
        "....o|oBBBB|BBBBo|o....",
        ".....|.oooo|oooo.|....."
      ] },
      "collarFront": { "off": [0, 16], "rows": [
        "......|....WK|KW....|......",
        "......|.....K|D..YZ.|......",
        "......|.....D|A.....|......",
        "......|.....K|A.....|......",
        "......|.....K|D.....|......",
        "......|.....A|A.....|......"
      ] },
      "collarSide": { "off": [0, 16], "rows": [
        "......|......|...K..|......",
        "......|......|...D..|......"
      ] }
    }
  },
  "parfit": {
    "colors": {
      "o": "#1a1420", "E": "#3a3a4a", "e": "#efe8dc", "S": "#e8bca0", "G": "#efd0bc", "s": "#c8a28a",
      "d": "#a28470", "p": "#e2a188", "H": "#e6e2da", "h": "#b4b0a8", "k": "#ffffff", "b": "#c4c0b8",
      "M": "#a0584c", "R": "#eceae4", "q": "#fafaf8", "r": "#b1b0ab", "v": "#2a2a2e", "T": "#d4d3cd",
      "t": "#b1b0ab", "W": "#ffffff", "K": "#b02a30", "U": "#efede8", "L": "#2a2a2e", "N": "#202022",
      "F": "#1a1214", "f": "#352e30"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#c8a28a", "e": "#c8a28a"},
    "parts": {
      "headFront": { "rows": [
        "..oo.|ooooo|ooooo|.oo..",
        "..okk|kHkHk|kHkkH|ko...",
        ".okHH|kHHkH|HkHHk|Hko..",
        "okHkH|HHHHH|HHHHH|kHko.",
        "oHHHH|HHHHH|HHHHH|HHHko",
        "oHkHS|SSGGG|GSSSS|SHkHo",
        "okHhS|bbbSS|SSbbb|ShHko",
        "oHHhS|eESSS|SSSEe|ShHHo",
        "okHhS|ssSSS|SSSss|ShHko",
        ".oHhS|SSSSs|dSSSS|ShHo.",
        ".okhs|SSSSS|SSSSS|shko.",
        "..oHs|SSMMM|MMSSS|sHo..",
        "..ohs|sSSSS|SSSSs|sho..",
        "...oo|sssSS|SSsss|oo...",
        ".....|ooooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        "..ooo|ooooo|o....|.....",
        ".okkH|kkHkk|ko...|.....",
        "okHHk|HHHHH|kko..|.....",
        "oHkHH|HHHHH|HHHko|.....",
        "okHHH|HHHHH|HHHko|.....",
        "oHHkH|HHHHH|HSSGG|So...",
        "okHHH|HHHHh|SSSSb|bSo..",
        "oHkHH|Hhsds|SSSSS|SeESo",
        ".oHHH|hssdd|SSSSS|SSSSo",
        "..oHk|hssSS|SSSSS|SSdso",
        "...oH|hsSSS|SSSSS|SSo..",
        "....o|sSSSS|SSSSM|Mo...",
        ".....|osSSS|SSSSS|o....",
        ".....|.ossS|SSsso|.....",
        ".....|..ooo|oooo.|....."
      ] },
      "coatFront": { "rows": [
        "......|...oWW|WWo...|......",
        "......|.ooWWK|KWWoo.|......",
        "....oo|qRRWKK|KKWRRr|oo....",
        "...oqq|RRRRKK|KKRRRR|rro...",
        "..oqqR|RRRRRK|KRRRRR|Rrro..",
        "..oqRR|oRRRRK|KRRRRo|RRro..",
        "..oqRR|oqRRRK|KRRRro|RRro..",
        "..oqRR|oqRRKK|KKRRro|RRro..",
        "..oqRR|oqRRKK|KKRRro|RRro..",
        "..oqRR|oqRRRk|kRRRro|RRro..",
        "..oqRR|oqRRRR|RRRRro|Rrro..",
        "..oqRR|oqRRRR|RRRRro|Rrro..",
        "..oGSS|oqRRRR|RRRrro|SSso..",
        "..oSSs|oqRRRR|RRRrro|Ssso..",
        "...ooo|ovvvvv|vvvvvo|ooo...",
        "......|ovvvvv|vvvvvo|......"
      ] },
      "coatFrontGesture": { "rows": [
        "......|...oWW|WWo...|......",
        "......|.ooWWK|KWWoo.|......",
        "....oo|qRRWKK|KKWRRr|oo....",
        "...oqq|RRRRKK|KKRRRR|rro...",
        "......|RRRRRK|KRRRRR|Rrro..",
        "......|oRRRRK|KRRRRo|RRro..",
        "......|oqRRRK|KRRRro|RRro..",
        "......|oqRRKK|KKRRro|RRro..",
        "......|oqRRKK|KKRRro|RRro..",
        "......|oqRRRk|kRRRro|RRro..",
        "......|oqRRRR|RRRRro|Rrro..",
        "......|oqRRRR|RRRRro|Rrro..",
        "......|oqRRRR|RRRrro|SSso..",
        "......|oqRRRR|RRRrro|Ssso..",
        "......|ovvvvv|vvvvvo|ooo...",
        "......|ovvvvv|vvvvvo|......"
      ] }
    }
  },
  "rawls": {
    "colors": {
      "o": "#1a1420", "E": "#2a2a30", "e": "#efe8dc", "S": "#e6b898", "G": "#eecdb7", "s": "#c69e83",
      "d": "#a1816a", "p": "#e09e82", "H": "#a8a49c", "h": "#7a766e", "k": "#c8c4bc", "b": "#5a564e",
      "g": "#1a1a1e", "M": "#9a5a4c", "m": "#c89a80", "R": "#8c8270", "q": "#9c9484", "r": "#696254",
      "v": "#464138", "T": "#7e7565", "t": "#696254", "W": "#c4d4e4", "K": "#2a3048", "U": "#9c9484",
      "L": "#5a5a5e", "N": "#444446", "F": "#1a1214", "f": "#352e30"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#c69e83", "e": "#c69e83"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|kkkoo|.....",
        "....o|kkHHH|kkkHH|o....",
        "...ok|HHHHH|HHHHH|ko...",
        "..okH|HSSSG|GGSSS|Hko..",
        "..oHS|SSSGG|GSSSS|SHo..",
        ".ohSS|bbbSS|SSbbb|SSho.",
        "osSSg|gggSS|SSggg|gSSso",
        "osSSg|eEgSS|SSgEe|gSSso",
        ".osSg|gggSs|dSggg|gSso.",
        ".osSS|SSSSs|dSSSS|SSso.",
        "..osS|SSSSS|SSSSS|Sso..",
        "..osS|SMMMM|MMMMS|Sso..",
        "...os|SSSSS|SSSSS|so...",
        "....o|sSSSS|SSSSs|o....",
        ".....|ooooo|ooooo|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|ooo..|.....",
        ".....|ookkk|kkkoo|.....",
        "....o|kkHHH|HHkkk|o....",
        "...ok|HHHHH|HHHHH|So...",
        "..okH|HHHHH|HHHhS|SSo..",
        "..oHH|HHHHH|HhhSG|GSSSo",
        ".okHH|HHHHh|SSSSS|bbSo.",
        ".ohHH|HHHhs|SSggg|ggSo.",
        ".ohHH|hssdd|SSSSg|eEgSo",
        "..ohH|hssSS|SSSSg|gggo.",
        "...oh|hsSSS|SSSSS|SSdso",
        "...oh|sSSSS|SSSSS|SSo..",
        "....o|sSSSS|SSSSS|MSo..",
        ".....|osSSS|SSSSm|So...",
        ".....|.ossS|SSSSo|.....",
        ".....|..ooo|oooo.|....."
      ] }
    }
  },
  "nozick": {
    "colors": {
      "o": "#1a1420", "E": "#2a2420", "e": "#efe8dc", "S": "#e0b090", "G": "#e9c8b1", "s": "#c1977c",
      "d": "#9d7b65", "p": "#dc987c", "H": "#b4b0aa", "h": "#807c76", "k": "#dcd8d2", "b": "#4a4440",
      "M": "#8a4a40", "m": "#c08a70", "R": "#a08a6a", "q": "#ad9a7f", "r": "#786850", "v": "#504535",
      "T": "#907c5f", "t": "#786850", "W": "#2a2a30", "K": "#2a2a30", "U": "#ad9a7f", "L": "#3a3a40",
      "N": "#2c2c30", "F": "#1a1214", "f": "#352e30"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#c1977c", "e": "#c1977c"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        "....o|okkkk|kkkko|o....",
        "...ok|kHkkH|HkkHk|ko...",
        "..okH|HkHHk|HHkHH|Hko..",
        "..oHH|HSSGG|GGSSH|HHo..",
        ".ohHS|SSSGG|GSSSS|SHho.",
        ".ohHS|bbbSS|SSbbb|SHho.",
        "ohHSS|eESSS|SSSEe|SSHho",
        "ohHSS|ssSSS|SSSss|SSHho",
        "ohhSS|SSSSs|dSSSS|SShho",
        ".ohsS|SSSSS|SSSSS|Ssho.",
        ".ohsS|SSMMM|MMSSS|Ssho.",
        "..oos|SSSmm|mSSSS|soo..",
        "....o|sSSSS|SSSSs|o....",
        ".....|ooooo|ooooo|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|oo...|.....",
        "....o|okkkk|kkoo.|.....",
        "...ok|kHkkH|kkkko|.....",
        "..okH|HkHHk|HHHkk|o....",
        ".okHH|HHkHH|HHHhS|SSo..",
        ".oHkH|HHHHH|HhSSG|GSo..",
        "ohHHk|HHHHh|SSSSb|bbSo.",
        "ohHHH|Hhsds|SSSSS|SeESo",
        "ohhHH|hssdd|SSSSS|SSSSo",
        ".ohhH|hssSS|SSSSS|SSdso",
        "..ohh|hsSSS|SSSSS|SSo..",
        "...oo|sSSSS|SSSSS|MSo..",
        ".....|osSSS|SSSSm|So...",
        ".....|.ossS|SSSSo|.....",
        ".....|..ooo|oooo.|....."
      ] }
    }
  },
  "wilde": {
    "colors": {
      "o": "#1a1420", "E": "#2a1e1a", "e": "#efe8dc", "S": "#e8c0a0", "G": "#efd3bc", "s": "#c8a58a",
      "d": "#a28670", "p": "#e2a488", "H": "#5a3a28", "h": "#3a2418", "k": "#7a5038", "b": "#3a2418",
      "M": "#a05048", "m": "#c88470", "R": "#3a2a44", "q": "#56485e", "r": "#2c2033", "v": "#1d1522",
      "T": "#34263d", "t": "#2c2033", "W": "#f2efe6", "K": "#e2d4b4", "U": "#56485e", "L": "#2a2232",
      "N": "#201a26", "F": "#1a1214", "f": "#352e30", "C": "#6ab04a", "c": "#3a7a2a"
    },
    "base": "_coat",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#c8a58a", "e": "#c8a58a"},
    "parts": {
      "headFront": { "rows": [
        ".....|..ooo|ooo..|.....",
        "....o|okkkH|Hkkko|o....",
        "...ok|kHHHh|HHHHk|ko...",
        "..okH|HHHHh|hHHHH|Hko..",
        "..oHH|HHSSG|GSSHH|HHo..",
        ".ohHH|SSSGG|GSSSS|HHho.",
        ".oHHS|bbbSS|SSbbb|SHHo.",
        "ohHHS|eESSS|SSSEe|SHHho",
        "ohHkS|ssSSS|SSSss|SkHho",
        "ohHHS|SSSSs|dSSSS|SHHho",
        "ohHhS|SSSSS|SSSSS|ShHho",
        "ohHhs|SSMMM|MMMSS|shHho",
        ".ohHs|SSSmm|mmSSS|sHho.",
        ".ohho|sSSSS|SSSSs|ohho.",
        "..oo.|ossss|sssso|.oo..",
        ".....|.oooo|oooo.|....."
      ] },
      "headSide": { "rows": [
        ".....|..ooo|oo...|.....",
        "....o|okkkk|Hko..|.....",
        "...ok|HHHHH|HHHko|.....",
        "..okH|HHHHH|HHHHk|o....",
        ".okHH|HHHHH|HHHSG|So...",
        ".oHHH|HHHHH|HhSSG|GSo..",
        "ohHkH|HHHHH|hSSSb|bbSo.",
        "ohHHk|HHHHh|sSSSS|SeESo",
        "ohHHH|kHHhs|dSSSS|SSSSo",
        "ohHkH|HHHhs|SSSSS|SSdso",
        "ohHHH|kHHhs|SSSSS|SSo..",
        ".ohHH|HHhsS|SSSSS|MSo..",
        "..ohh|Hhoss|SSSSm|So...",
        "...oo|o..os|SSSso|.....",
        ".....|....o|oooo.|....."
      ] },
      "collarFront": { "off": [0, 16], "rows": [
        "......|......|..oo..|......",
        "......|......|.oCco.|......",
        "......|......|.ocCo.|......",
        "......|......|..oo..|......"
      ] }
    }
  },
  "zhuangzi": {
    "colors": {
      "o": "#1a1420", "E": "#2a1e1c", "e": "#efe8dc", "S": "#e0b088", "G": "#e9c8ac", "s": "#c19775",
      "d": "#9d7b5f", "p": "#dc9876", "H": "#2a2420", "h": "#16121a", "k": "#4a4040", "l": "#4a4040",
      "C": "#2a2420", "x": "#121016", "g": "#c8a050", "B": "#2a2420", "b": "#2a2020", "M": "#8a4a3e",
      "m": "#c0906a", "R": "#d4c8aa", "q": "#dad0b6", "r": "#aea48b", "v": "#3e5a3e", "T": "#3e5a3e",
      "t": "#324832", "W": "#ece4d0", "w": "#bdb6a6", "Z": "#6a5a3a", "z": "#4a3f29", "J": "#6cb898",
      "j": "#4c816a", "y": "#3e5a3e", "F": "#2a2420", "f": "#4a4541"
    },
    "base": "_robe",
    "talk": {"M": "#3a1a18", "m": "#5a2a26"},
    "blink": {"E": "#c19775"},
    "parts": {
      "headFront": { "rows": [
        ".....|...oo|oo...|.....",
        ".....|..okk|Cxo..|.....",
        "...og|gggkC|Cxggg|o....",
        ".....|..okC|Cxo..|.....",
        ".....|ooHHH|HHHoo|.....",
        "...oo|kHHHH|HHHHH|oo...",
        "..okH|HHHHH|HHHHH|hho..",
        ".okHH|HSSGG|GSSHH|Hhho.",
        ".oHHS|SSSGG|SSSSS|SHho.",
        ".oHHS|bbbSS|SSbbb|SHho.",
        "osSHS|EESSS|SSSEE|SHsso",
        "osSSS|ssSSS|sSSss|SSsso",
        ".osSp|SSSSs|dSSSS|pSso.",
        "..oSS|SBBBS|SBBBS|SSo..",
        "..oSS|BSSMM|MMSSB|SSo..",
        "...oS|BSSSS|SSSSB|So...",
        "...os|SSSBB|BBSSS|so...",
        "....o|sSSBB|BBSSs|o....",
        ".....|ooSBB|BBSoo|.....",
        ".....|..oBB|Bo...|.....",
        ".....|...oB|o....|....."
      ] },
      "headSide": { "rows": [
        ".....|....o|ooo..|.....",
        ".....|...ok|kCxo.|.....",
        ".....|.ogkk|CCxgg|o....",
        ".....|...ok|CCxo.|.....",
        ".....|.ooHH|HHHoo|.....",
        "...oo|kHHHH|HHHHH|o....",
        "..okH|HHHHH|HHHHS|So...",
        "..oHH|HHHHH|HSSGG|GSo..",
        ".okHH|HHHHh|SSSSS|SSo..",
        ".oHHH|HHHhS|SSSSS|bbSo.",
        ".oHHH|HHhsd|sSSSS|SESo.",
        ".ohHH|HHhsd|dSSSS|SSSSo",
        "..ohH|Hhsss|SSSSp|SSso.",
        "..ohh|sSSSS|SSSSB|BBo..",
        "...os|SSSSS|SSSBS|MBo..",
        "....o|sSSSS|SSSBS|mBo..",
        ".....|osSSS|SSBBB|Bo...",
        ".....|.ossS|SBBBo|.....",
        ".....|..ooo|oBBo.|.....",
        ".....|.....|.oo..|....."
      ] }
    }
  }
}/*END*/;

// ---- runtime ----
// Resolved looks: shared bases ('_' ids) merged in, rulers stripped from every row.
function resolveHD(look) {
  const strip = (part) => Object.assign({}, part, { rows: part.rows.map((r) => r.replace(/\|/g, '')) });
  const base = HD_LOOKS[look.base] || {};
  const parts = {};
  Object.entries(Object.assign({}, base.parts, look.parts)).forEach(([n, p]) => { parts[n] = strip(p); });
  return Object.assign({}, look, { parts, poses: Object.assign({}, base.poses, look.poses) });
}

// Lighten (t > 0) or darken (t < 0) a #rrggbb colour.
function shadeHex(hex, t) {
  const n = parseInt(hex.slice(1), 16);
  const ch = (v) => Math.round(t > 0 ? v + (255 - v) * t : v * (1 + t));
  const r = ch(n >> 16), g = ch((n >> 8) & 255), b = ch(n & 255);
  return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
}

/*
  Stand-in look for a thinker who has a profile in content.js but no finished art:
  the shared robe or coat body with a generic head, in the colours from THINKERS[id].sprite.
*/
function standInLook(spec) {
  const S = spec.skin || '#e0ae86', H = spec.hair || '#4a3a30', R = spec.coat || '#4a4058';
  const beard = !!spec.beard;
  const colors = {
    o: '#1a1420', S, G: shadeHex(S, 0.3), s: shadeHex(S, -0.18), d: shadeHex(S, -0.35), p: '#d98a70',
    E: '#2a1e1c', e: '#efe7d8', M: '#8a4a3e', m: S,
    H, h: shadeHex(H, -0.3), k: shadeHex(H, 0.3),
    B: beard ? shadeHex(H, 0.08) : S, b: beard ? shadeHex(H, -0.22) : shadeHex(S, -0.18),
    R, q: shadeHex(R, 0.2), r: shadeHex(R, -0.28), v: shadeHex(R, -0.5),
  };
  if (spec.dress === 'robe') {
    Object.assign(colors, {
      T: '#efe3c2', t: '#cdbb92', W: '#e4dac4', w: '#b8ac94', Z: '#d4a24c', z: '#9a7030',
      J: '#6cb898', j: '#3c7a62', y: '#a07830', F: '#2a2024', f: '#4a3a40',
    });
  } else {
    Object.assign(colors, {
      T: shadeHex(R, -0.15), t: shadeHex(R, -0.3), W: '#f2efe6', K: '#1a1418', U: shadeHex(R, 0.3),
      L: '#2a2a34', N: '#1c1c24', F: '#1e1618', f: '#3a2e30',
    });
  }
  return {
    base: spec.dress === 'robe' ? '_robe' : '_coat',
    colors,
    talk: { M: '#3a1a18', m: '#5a2a26' },
    blink: { E: colors.s, e: colors.s },
    parts: HD_LOOKS._standin.parts,
  };
}

const HD = (() => {
  const out = {};
  Object.entries(HD_LOOKS).forEach(([id, look]) => { if (id[0] !== '_') out[id] = resolveHD(look); });
  if (typeof THINKERS !== 'undefined') {
    Object.entries(THINKERS).forEach(([id, t]) => {
      if (!out[id] && t.sprite) out[id] = Object.assign(resolveHD(standInLook(t.sprite)), { standIn: true });
    });
  }
  return out;
})();

function hasHD(id) { return Object.prototype.hasOwnProperty.call(HD, id); }

/*
  Paint one HD pose, facing front or right (sprites.js flips it for 'left').
  opts.gesture swaps the seated pose for its talking gesture, opts.breath lowers the head 1 px.
  A layer naming a part the look doesn't have is skipped (e.g. a collar only one thinker wears).
  The canvas carries fx/fy: the pixel that sits on the floor or seat.
*/
function buildHD(id, body, opts) {
  const look = HD[id];
  let name = body;
  if (opts.gesture && look.poses[body + 'Talk']) name = body + 'Talk';
  const pose = look.poses[name] || look.poses.frontStand;
  const colors = Object.assign({}, look.colors, opts.talk ? look.talk : null, opts.blink ? look.blink : null);
  const c = document.createElement('canvas');
  c.width = pose.size[0]; c.height = pose.size[1];
  const g = c.getContext('2d');
  pose.layers.forEach((layer) => {
    const part = look.parts[layer.part];
    if (!part) return;
    if (opts.shadow && layer.part.indexOf('headHat') === 0) return;
    let rows = part.rows;
    if (layer.rows) rows = rows.slice(0, layer.rows);
    if (layer.mirror) rows = rows.map(mirrorRow);
    const off = part.off || [0, 0];
    const dy = opts.breath && layer.part.indexOf('head') === 0 ? 1 : 0;
    paintGrid(g, rows, layer.at[0] + off[0], layer.at[1] + off[1] + dy, colors);
  });
  c.fx = pose.foot[0]; c.fy = pose.foot[1];
  return c;
}
