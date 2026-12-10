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
        ".oxxx|xxxxx|xxxxx|xxxo.",
        "..oHH|HhSSS|SSGGS|SSo..",
        "..oHH|HhSSS|SSSSS|llSo.",
        "..oHH|hsdsS|SSSSS|lEso.",
        "..oHH|hsddS|SSSSS|sSSSo",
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
        ".ojHH|jHHhs|ddSSS|ESo..",
        ".ojHH|jHHhs|sSSSS|sSSo.",
        ".ojHH|jHHHh|SSSSS|SSSSo",
        ".ojHH|jHHHh|sSSSS|hBBo.",
        ".ojHH|jHHHh|ssSSS|SMho.",
        ".ojHH|jHHHh|ossSS|SmSo.",
        ".ojHH|jHHHh|.ossS|Bo...",
        ".ojHH|jHHHh|..ooo|o....",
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
        "..oSS|SSSSS|SSSSS|SSo..",
        "..ojS|SSSSS|SSSSS|SSo..",
        ".ojHH|SSSSS|SSSSS|hhSo.",
        ".ojHH|HsdsS|SSSSS|wESo.",
        ".ohHH|HsddS|SSSSS|ssSSo",
        "..ohH|hssSS|SSSSS|SSSSo",
        "..ohh|SSSSS|SSSSs|SSsso",
        "...oS|SSSSS|SSSSS|MMo..",
        "...os|SSSSS|SSSSS|mSo..",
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
        ".ojHH|HHHHH|HHHHS|GSSo.",
        ".oHHH|Hoooo|HHhSS|SSSo.",
        ".oHHH|ojjHH|ohsSS|SbSo.",
        ".oHHH|oHkkh|osSSS|SeEo.",
        ".ohHH|Hoooo|hsSSS|SSSSo",
        ".ohHH|ojjHH|osSSS|SSSso",
        "onnno|oHkkh|osSSS|SsSo.",
        ".onoH|Hoooo|hsSSS|SMMo.",
        "..oHo|ohhho|sSSSS|SmSo.",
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
        "..oHS|SSSSS|SSSSS|SSo..",
        ".olHH|SsdsS|SSSSl|lSo..",
        ".oHHH|SsddS|SSSSS|llSo.",
        ".oHHH|hssSS|SSSSS|ESSo.",
        ".oHHH|hSSSS|SSSSS|SSSSo",
        ".oHHh|SSSSS|SSSSS|SsSo.",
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
        "..ojH|HHHHH|HSSSG|GSo..",
        "..oHH|HHHHh|SSSSS|SSo..",
        "..oHH|HHHhS|SSSSS|bbSo.",
        "..oHH|Hhsds|SSSSS|SwEo.",
        "..ohH|hssdd|SSSSS|SSSSo",
        "..ohh|sSsss|SSSSS|SSSSo",
        "...os|SSSSS|SSSSS|SSsso",
        "...os|SSSSS|SSSSS|SSo..",
        "....o|sSSSS|SSSSS|MSo..",
        "....o|sSSSS|SSSSS|mo...",
        ".....|ossSS|SSSSo|o....",
        ".....|.oooo|oooo.|....."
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
        ".olHh|lHhsd|sSSSS|nnSo.",
        ".ohHl|HhHsd|dSSSS|SESo.",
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
        "...oh|BsSss|SSSSS|SSsso",
        "...oB|BSSSS|SSSSS|BSo..",
        "....o|BBSSS|SSSBB|BBo..",
        "....o|BBBSS|SBBBB|MBo..",
        "....o|BBBBB|BBBBB|mBo..",
        ".....|obBBB|BBBBB|Bo...",
        ".....|.obBB|BBBbo|.....",
        ".....|..oob|bboo.|.....",
        ".....|....o|oo...|....."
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
        "..ohH|lHhHl|SSSSS|SSo..",
        ".olHh|lHhHS|SSSSS|SSo..",
        ".ohHl|Hhsds|SSSSS|nnSo.",
        ".olHh|Hhsdd|SSSSS|SESo.",
        "..ohH|lhssS|SSSSS|SSSSo",
        "..olh|BSSSS|SSSSS|SSsso",
        "...oB|BBSSS|SSSSS|SBo..",
        "...oB|BBBSS|SSBBB|BMo..",
        "....o|BBBBB|BBBBB|mBo..",
        "....o|bBBlB|BBlBB|Bo...",
        ".....|obBBB|lBBbo|.....",
        ".....|.oobB|BBoo.|.....",
        ".....|...oo|oo...|....."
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
