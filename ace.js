let players = []
let playersLog = []
var game = { started: false, paused: false, players: [], ballSide: 0, teamID: 0, lastKickID: 0, touchCount: 2, mode: null, score: false, service: false, inGameTime: null, redScore: 0, blueScore: 0, timeElapsed: 0 }
var gameInfos = { rallyStart: 0, rallyTouchCount: 0, rallyBlockCount: 0 }


// ROOM _________________________________________________________________________________________________________________________________________________

if (typeof newbies === 'undefined') {
  var newbies = false;
}

if (typeof public === 'undefined') {
  var public = true;
}

var roomName = "      🏐 BORE | CAMPEONATO VOLLEY 🏐 "
var maxPlayers = 20;

if (newbies) {
	roomName = "      🏐 BORE | CAMPEONATO VOLLEY"
	maxPlayers = 20;
}

if (typeof token === 'undefined') {
	var room = HBInit({
		roomName: roomName,
		maxPlayers: maxPlayers,
		noPlayer: true,
		geo: { "code": "BR", "lat": -19.925, "lon": -43.925 },
		public: public,
	});
} else {
	var room = HBInit({
		roomName: roomName,
		maxPlayers: maxPlayers,
		noPlayer: true,
		geo: { "code": "BR", "lat": -19.925, "lon": -43.925 },
		public: public,
		token: token,
	});
}

var purplecolor = 0xAF19C9;
var cyancolor = 0xbfeeee;
var yellowcolor = 0xffdb55;
var redcolor = 0xf02020;
var orangecolor = 0xff8800;
var bluecolor = 0x1e90ff;
var goldcolor = 0xffdea6;
var whitecolor = 0xFFFFFF;
var graycolor = 0xa0a0a0;
var darkgraycolor = 0x383838;
var greencolor = 0x00C240;

var ballcolor = 0xe9d923;
var chatcolor = 0xf0f0f0;
var afkcolor = cyancolor
var modcolor = 0xffdda7;
var helpercolor = 0xbbdab1;
var haxcolor = 0x8ED2AB;

var discord = "https://discord.gg/P8wrpbUdSt"
var modpassword = "!bett"
var helperpassword = "!zimmer"
var password = null


var cf = room.CollisionFlags

var V2 = `{ "name" : "Volleyball V2 | LeoZ", "width" : 450, "height" : 260, "spawnDistance" : 280, "bg" : { "type" : "hockey", "width" : 350, "height" : 160, "kickOffRadius" : 0, "cornerRadius" : 0 }, "maxViewWidth" : 2500, "vertexes" : [ /* 0 */ { "x" : 0, "y" : 160, "trait" : "ballArea", "curve" : -30 }, /* 1 */ { "x" : 0, "y" : -160, "trait" : "ballArea", "curve" : -30 }, /* 2 */ { "x" : -150, "y" : 160, "bCoef" : 1.5, "cMask" : ["ball" ], "trait" : "ballArea" }, /* 3 */ { "x" : -150, "y" : -160, "bCoef" : 1.5, "cMask" : ["ball" ], "trait" : "ballArea" }, /* 4 */ { "x" : 150, "y" : 160, "bCoef" : 1.5, "cMask" : ["ball" ], "trait" : "ballArea" }, /* 5 */ { "x" : 150, "y" : -160, "bCoef" : 1.5, "cMask" : ["ball" ], "trait" : "ballArea" }, /* 6 */ { "x" : 150, "y" : 160, "cMask" : ["blue" ], "cGroup" : ["blueKO" ], "trait" : "kickOffBarrier", "curve" : 0, "vis" : false, "color" : "555555" }, /* 7 */ { "x" : 150, "y" : -160, "cMask" : ["blue" ], "cGroup" : ["blueKO" ], "trait" : "kickOffBarrier", "vis" : false, "color" : "555555" }, /* 8 */ { "x" : 0, "y" : -170, "bCoef" : 1, "trait" : "net" }, /* 9 */ { "x" : 0, "y" : 170, "bCoef" : 1, "trait" : "net" }, /* 10 */ { "x" : -150, "y" : 160, "trait" : "redLine" }, /* 11 */ { "x" : -350, "y" : 160, "cMask" : ["blue" ], "trait" : "redLine", "curve" : 200, "vis" : true, "color" : "e9d923" }, /* 12 */ { "x" : -350, "y" : -160, "cMask" : ["blue" ], "trait" : "redLine", "curve" : 200, "vis" : true, "color" : "555555" }, /* 13 */ { "x" : -150, "y" : -160, "trait" : "redLine" }, /* 14 */ { "x" : 150, "y" : -160, "trait" : "blueLine" }, /* 15 */ { "x" : 350, "y" : -160, "cMask" : ["red" ], "trait" : "blueLine", "curve" : 200, "vis" : true, "color" : "e9d923" }, /* 16 */ { "x" : 350, "y" : 160, "cMask" : ["red" ], "trait" : "blueLine", "curve" : 200, "vis" : true, "color" : "e9d923" }, /* 17 */ { "x" : 150, "y" : 160, "trait" : "blueLine" }, /* 18 */ { "x" : -150, "y" : 160, "trait" : "ballArea" }, /* 19 */ { "x" : -150, "y" : -160, "trait" : "ballArea" }, /* 20 */ { "x" : 150, "y" : 160, "trait" : "ballArea" }, /* 21 */ { "x" : 150, "y" : -160, "trait" : "ballArea" }, /* 22 */ { "x" : -150, "y" : 160, "cMask" : ["red" ], "cGroup" : ["redKO" ], "trait" : "kickOffBarrier", "curve" : 0, "vis" : false, "color" : "555555" }, /* 23 */ { "x" : -150, "y" : -160, "cMask" : ["red" ], "cGroup" : ["redKO" ], "trait" : "kickOffBarrier", "vis" : false, "color" : "555555" }, /* 24 */ { "x" : 150, "y" : 160, "trait" : "ballArea" }, /* 25 */ { "x" : 150, "y" : -160, "trait" : "ballArea" }, /* 26 */ { "x" : 0, "y" : -170, "bCoef" : 0, "cMask" : ["red","blue" ], "color" : "555555", "vis" : false }, /* 27 */ { "x" : 0, "y" : -400, "bCoef" : 0, "cMask" : ["red","blue" ], "color" : "555555", "vis" : false }, /* 28 */ { "x" : 0, "y" : -170, "bCoef" : 3.75, "trait" : "net" }, /* 29 */ { "x" : 0, "y" : 170, "bCoef" : 3.75, "trait" : "net" }, /* 30 */ { "x" : -150, "y" : 160, "trait" : "ballArea" }, /* 31 */ { "x" : -150, "y" : -160, "trait" : "ballArea" }, /* 32 */ { "x" : 0.25, "y" : -170, "bCoef" : 1, "trait" : "net" }, /* 33 */ { "x" : 0.25, "y" : 170, "bCoef" : 1, "trait" : "net" }, /* 34 */ { "x" : 0, "y" : 170, "bCoef" : 0, "cMask" : ["red","blue" ], "color" : "555555", "vis" : false }, /* 35 */ { "x" : 0, "y" : 400, "bCoef" : 0, "cMask" : ["red","blue" ], "color" : "555555", "vis" : false }, /* 36 */ { "x" : -150, "y" : 160, "cMask" : ["c2" ], "cGroup" : ["c2" ], "trait" : "ballArea", "curve" : 0 }, /* 37 */ { "x" : -150, "y" : -160, "cMask" : ["c2" ], "cGroup" : ["c2" ], "trait" : "ballArea", "curve" : 0 }, /* 38 */ { "x" : 150, "y" : 160, "cMask" : ["c2" ], "cGroup" : ["c2" ], "trait" : "ballArea", "curve" : 0 }, /* 39 */ { "x" : 150, "y" : -160, "cMask" : ["c2" ], "cGroup" : ["c2" ], "trait" : "ballArea", "curve" : 0 }, /* 40 */ { "x" : 0, "y" : -170, "bCoef" : 3, "trait" : "net", "color" : "000000" }, /* 41 */ { "x" : 0, "y" : 170, "bCoef" : 3, "trait" : "net", "color" : "000000" }, /* 42 */ { "x" : -150, "y" : 160, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "trait" : "kickOffBarrier", "curve" : 0, "vis" : false, "color" : "555555", "bias" : 14 }, /* 43 */ { "x" : 150, "y" : 160, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "trait" : "kickOffBarrier", "vis" : false, "color" : "555555", "curve" : 0, "bias" : 14 }, /* 44 */ { "x" : 150, "y" : -160, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "trait" : "kickOffBarrier", "curve" : 0, "vis" : false, "color" : "555555", "bias" : 14 }, /* 45 */ { "x" : -150, "y" : -160, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "trait" : "kickOffBarrier", "vis" : false, "color" : "555555", "curve" : 0, "bias" : 14 }, /* 46 */ { "x" : -150, "y" : 160, "cMask" : ["red" ], "cGroup" : ["redKO" ], "trait" : "kickOffBarrier", "curve" : 0, "vis" : false, "color" : "555555" }, /* 47 */ { "x" : 0, "y" : 160, "cMask" : ["red" ], "cGroup" : ["redKO" ], "trait" : "kickOffBarrier", "vis" : false, "color" : "555555" }, /* 48 */ { "x" : -150, "y" : -160, "cMask" : ["red" ], "cGroup" : ["redKO" ], "trait" : "kickOffBarrier", "curve" : 0, "vis" : false, "color" : "555555" }, /* 49 */ { "x" : 0, "y" : -160, "cMask" : ["red" ], "cGroup" : ["redKO" ], "trait" : "kickOffBarrier", "vis" : false, "color" : "555555" }, /* 50 */ { "x" : 150, "y" : 160, "cMask" : ["blue" ], "cGroup" : ["blueKO" ], "trait" : "kickOffBarrier", "curve" : 0, "vis" : false, "color" : "555555" }, /* 51 */ { "x" : 0, "y" : 160, "cMask" : ["blue" ], "cGroup" : ["blueKO" ], "trait" : "kickOffBarrier", "vis" : false, "color" : "555555", "curve" : 0 }, /* 52 */ { "x" : 150, "y" : -160, "cMask" : ["blue" ], "cGroup" : ["blueKO" ], "trait" : "kickOffBarrier", "curve" : 0, "vis" : false, "color" : "555555" }, /* 53 */ { "x" : 0, "y" : -160, "cMask" : ["blue" ], "cGroup" : ["blueKO" ], "trait" : "kickOffBarrier", "vis" : false, "color" : "555555", "curve" : 0 }, /* 54 */ { "x" : -150, "y" : -160, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0 }, /* 55 */ { "x" : -150, "y" : -174, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0 }, /* 56 */ { "x" : 150, "y" : -160, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0 }, /* 57 */ { "x" : 150, "y" : -174, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0 }, /* 58 */ { "x" : 150, "y" : 160, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0 }, /* 59 */ { "x" : 150, "y" : 174, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0 }, /* 60 */ { "x" : -150, "y" : 160, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0 }, /* 61 */ { "x" : -150, "y" : 174, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0 }, /* 62 */ { "x" : -150, "y" : -174, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ] }, /* 63 */ { "x" : 150, "y" : -174, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ] }, /* 64 */ { "x" : -150, "y" : 174, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ] }, /* 65 */ { "x" : 150, "y" : 174, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ] } ], "segments" : [ { "v0" : 2, "v1" : 4, "bCoef" : 1.5, "cMask" : ["ball" ], "trait" : "line", "y" : 200 }, { "v0" : 3, "v1" : 5, "bCoef" : 1.5, "cMask" : ["ball" ], "trait" : "line", "y" : -200 }, { "v0" : 10, "v1" : 11, "trait" : "redLine" }, { "v0" : 11, "v1" : 12, "trait" : "redLine" }, { "v0" : 12, "v1" : 13, "trait" : "redLine" }, { "v0" : 14, "v1" : 15, "trait" : "blueLine" }, { "v0" : 15, "v1" : 16, "trait" : "blueLine" }, { "v0" : 16, "v1" : 17, "trait" : "blueLine" }, { "v0" : 6, "v1" : 7, "vis" : false, "color" : "555555", "cMask" : ["blue" ], "cGroup" : ["blueKO" ], "trait" : "kickOffBarrier", "x" : 150 }, { "v0" : 22, "v1" : 23, "vis" : false, "color" : "555555", "cMask" : ["red" ], "cGroup" : ["redKO" ], "trait" : "kickOffBarrier", "x" : -150 }, { "v0" : 26, "v1" : 27, "vis" : false, "color" : "555555", "bCoef" : 0, "cMask" : ["red","blue" ], "x" : 0 }, { "v0" : 34, "v1" : 35, "vis" : false, "color" : "555555", "bCoef" : 0, "cMask" : ["red","blue" ], "x" : 0 }, { "v0" : 36, "v1" : 37, "curve" : 0, "cMask" : ["c2" ], "cGroup" : ["c2" ], "trait" : "line", "x" : -150 }, { "v0" : 38, "v1" : 39, "curve" : 0, "cMask" : ["c2" ], "cGroup" : ["c2" ], "trait" : "line", "x" : 150 }, { "v0" : 40, "v1" : 41, "color" : "000000", "bCoef" : 3, "trait" : "net", "x" : 0 }, { "v0" : 42, "v1" : 43, "curve" : 0, "vis" : false, "color" : "555555", "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 14, "x" : -130, "y" : 200 }, { "v0" : 44, "v1" : 45, "curve" : 0, "vis" : false, "color" : "555555", "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 14, "x" : -130, "y" : -200 }, { "v0" : 46, "v1" : 47, "vis" : false, "color" : "555555", "cMask" : ["red" ], "cGroup" : ["redKO" ], "trait" : "kickOffBarrier", "x" : -130 }, { "v0" : 48, "v1" : 49, "vis" : false, "color" : "555555", "cMask" : ["red" ], "cGroup" : ["redKO" ], "trait" : "kickOffBarrier", "x" : -130, "y" : -200 }, { "v0" : 50, "v1" : 51, "curve" : 0, "vis" : false, "color" : "555555", "cMask" : ["blue" ], "cGroup" : ["blueKO" ], "trait" : "kickOffBarrier", "x" : 130 }, { "v0" : 52, "v1" : 53, "curve" : 0, "vis" : false, "color" : "555555", "cMask" : ["blue" ], "cGroup" : ["blueKO" ], "trait" : "kickOffBarrier", "x" : 130, "y" : -200 }, { "v0" : 54, "v1" : 55, "curve" : 0, "vis" : false, "color" : "555555", "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0, "x" : -150 }, { "v0" : 56, "v1" : 57, "curve" : 0, "vis" : false, "color" : "555555", "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0, "x" : 150 }, { "v0" : 58, "v1" : 59, "curve" : 0, "vis" : false, "color" : "555555", "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0, "x" : -150 }, { "v0" : 60, "v1" : 61, "curve" : 0, "vis" : false, "color" : "555555", "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0, "x" : 150 }, { "v0" : 62, "v1" : 63, "curve" : 0, "vis" : false, "color" : "555555", "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0, "y" : -184 }, { "v0" : 64, "v1" : 65, "curve" : 0, "vis" : false, "color" : "555555", "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0, "y" : 184 } ], "goals" : [ { "p0" : [10,-200 ], "p1" : [10,200 ], "team" : "blue" }, { "p0" : [-10,-200 ], "p1" : [-10,200 ], "team" : "red" } ], "discs" : [ { "radius" : 7, "invMass" : 5.6, "pos" : [0,0 ], "color" : "e9d923", "bCoef" : 0.25, "cMask" : ["c0" ], "cGroup" : ["c0","kick" ], "damping" : 0.991 }, { "radius" : 0.001, "pos" : [0,0 ], "color" : "transparent", "bCoef" : 3, "cMask" : ["c1" ], "cGroup" : ["c1","score" ] }, { "pos" : [0,170 ], "color" : "FFCCCC", "bCoef" : 0, "trait" : "netPost" }, { "pos" : [0,-170 ], "color" : "FFCCCC", "bCoef" : 0, "trait" : "netPost" }, { "radius" : 0.001, "pos" : [0,1000 ], "color" : "transparent", "cMask" : ["" ] }, { "radius" : 0.001, "pos" : [0,1000 ], "color" : "transparent", "cMask" : ["" ] } ], "planes" : [ { "normal" : [0,-1 ], "dist" : -400, "bCoef" : 0, "cMask" : ["red","blue" ] }, { "normal" : [0,1 ], "dist" : -400, "bCoef" : 0, "cMask" : ["red","blue" ] } ], "traits" : { "ballArea" : { "vis" : false, "bCoef" : 1, "cMask" : ["ball" ] }, "netPost" : { "radius" : 4, "invMass" : 0, "bCoef" : 0.5 }, "net" : { "vis" : true, "bCoef" : 0.1, "cMask" : ["red","blue" ], "colour" : "000000" }, "xNet" : { "vis" : false, "bCoef" : 0.1, "cMask" : ["red","blue" ] }, "line" : { "vis" : true, "cMask" : ["" ], "color" : "FFFFFF" }, "redLine" : { "vis" : true, "cMask" : ["" ], "color" : "FF4A4A" }, "blueLine" : { "vis" : true, "cMask" : ["" ], "color" : "6782FE" }, "kickOffBarrier" : { "vis" : false, "bCoef" : 0.1, "cGroup" : ["redKO","blueKO" ], "cMask" : ["red","blue" ] } }, "playerPhysics" : { "bCoef" : 0.75, "kickStrength" : 1, "invMass" : 0.5, "damping" : 0.96, "radius" : 15 }, "ballPhysics" : "disc0", "joints" : [ { "d0" : 4, "d1" : 5, "strength" : 0, "color" : "BF47D3" } ], "redSpawnPoints" : [ ], "blueSpawnPoints" : [ ], "canBeStored" : false, "kickOffReset" : "full", "cameraFollow" : "ball" }`
var V3 = `{ "name" : "Volleyball V3 | LeoZ", "width" : 450, "height" : 300, "spawnDistance" : 280, "bg" : { "type" : "hockey", "width" : 350, "height" : 200, "kickOffRadius" : 0, "cornerRadius" : 0 }, "maxViewWidth" : 2500, "vertexes" : [ /* 0 */ { "x" : 0, "y" : 200, "trait" : "ballArea", "curve" : -30 }, /* 1 */ { "x" : 0, "y" : -200, "trait" : "ballArea", "curve" : -30 }, /* 2 */ { "x" : -150, "y" : 200, "bCoef" : 1.5, "cMask" : ["ball" ], "trait" : "ballArea" }, /* 3 */ { "x" : -150, "y" : -200, "bCoef" : 1.5, "cMask" : ["ball" ], "trait" : "ballArea" }, /* 4 */ { "x" : 150, "y" : 200, "bCoef" : 1.5, "cMask" : ["ball" ], "trait" : "ballArea" }, /* 5 */ { "x" : 150, "y" : -200, "bCoef" : 1.5, "cMask" : ["ball" ], "trait" : "ballArea" }, /* 6 */ { "x" : 150, "y" : 200, "cMask" : ["blue" ], "cGroup" : ["blueKO" ], "trait" : "kickOffBarrier", "curve" : 0, "vis" : false, "color" : "555555" }, /* 7 */ { "x" : 150, "y" : -200, "cMask" : ["blue" ], "cGroup" : ["blueKO" ], "trait" : "kickOffBarrier", "vis" : false, "color" : "555555" }, /* 8 */ { "x" : 0, "y" : -210, "bCoef" : 1, "trait" : "net" }, /* 9 */ { "x" : 0, "y" : 210, "bCoef" : 1, "trait" : "net" }, /* 10 */ { "x" : -150, "y" : 200, "trait" : "redLine" }, /* 11 */ { "x" : -350, "y" : 200, "cMask" : ["blue" ], "trait" : "redLine", "curve" : 200, "vis" : true, "color" : "e9d923" }, /* 12 */ { "x" : -350, "y" : -200, "cMask" : ["blue" ], "trait" : "redLine", "curve" : 200, "vis" : true, "color" : "555555" }, /* 13 */ { "x" : -150, "y" : -200, "trait" : "redLine" }, /* 14 */ { "x" : 150, "y" : -200, "trait" : "blueLine" }, /* 15 */ { "x" : 350, "y" : -200, "cMask" : ["red" ], "trait" : "blueLine", "curve" : 200, "vis" : true, "color" : "e9d923" }, /* 16 */ { "x" : 350, "y" : 200, "cMask" : ["red" ], "trait" : "blueLine", "curve" : 200, "vis" : true, "color" : "e9d923" }, /* 17 */ { "x" : 150, "y" : 200, "trait" : "blueLine" }, /* 18 */ { "x" : -150, "y" : 200, "trait" : "ballArea" }, /* 19 */ { "x" : -150, "y" : -200, "trait" : "ballArea" }, /* 20 */ { "x" : 150, "y" : 200, "trait" : "ballArea" }, /* 21 */ { "x" : 150, "y" : -200, "trait" : "ballArea" }, /* 22 */ { "x" : -150, "y" : 200, "cMask" : ["red" ], "cGroup" : ["redKO" ], "trait" : "kickOffBarrier", "curve" : 0, "vis" : false, "color" : "555555" }, /* 23 */ { "x" : -150, "y" : -200, "cMask" : ["red" ], "cGroup" : ["redKO" ], "trait" : "kickOffBarrier", "vis" : false, "color" : "555555" }, /* 24 */ { "x" : 150, "y" : 200, "trait" : "ballArea" }, /* 25 */ { "x" : 150, "y" : -200, "trait" : "ballArea" }, /* 26 */ { "x" : 0, "y" : -210, "bCoef" : 0, "cMask" : ["red","blue" ], "color" : "555555", "vis" : false }, /* 27 */ { "x" : 0, "y" : -500, "bCoef" : 0, "cMask" : ["red","blue" ], "color" : "555555", "vis" : false }, /* 28 */ { "x" : 0, "y" : -210, "bCoef" : 3.75, "trait" : "net" }, /* 29 */ { "x" : 0, "y" : 210, "bCoef" : 3.75, "trait" : "net" }, /* 30 */ { "x" : -150, "y" : 200, "trait" : "ballArea" }, /* 31 */ { "x" : -150, "y" : -200, "trait" : "ballArea" }, /* 32 */ { "x" : 0.25, "y" : -210, "bCoef" : 1, "trait" : "net" }, /* 33 */ { "x" : 0.25, "y" : 210, "bCoef" : 1, "trait" : "net" }, /* 34 */ { "x" : 0, "y" : 210, "bCoef" : 0, "cMask" : ["red","blue" ], "color" : "555555", "vis" : false }, /* 35 */ { "x" : 0, "y" : 500, "bCoef" : 0, "cMask" : ["red","blue" ], "color" : "555555", "vis" : false }, /* 36 */ { "x" : -150, "y" : 200, "cMask" : ["c2" ], "cGroup" : ["c2" ], "trait" : "ballArea", "curve" : 0 }, /* 37 */ { "x" : -150, "y" : -200, "cMask" : ["c2" ], "cGroup" : ["c2" ], "trait" : "ballArea", "curve" : 0 }, /* 38 */ { "x" : 150, "y" : 200, "cMask" : ["c2" ], "cGroup" : ["c2" ], "trait" : "ballArea", "curve" : 0 }, /* 39 */ { "x" : 150, "y" : -200, "cMask" : ["c2" ], "cGroup" : ["c2" ], "trait" : "ballArea", "curve" : 0 }, /* 40 */ { "x" : 0, "y" : -210, "bCoef" : 3, "trait" : "net", "color" : "000000" }, /* 41 */ { "x" : 0, "y" : 210, "bCoef" : 3, "trait" : "net", "color" : "000000" }, /* 42 */ { "x" : -150, "y" : 200, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "trait" : "kickOffBarrier", "curve" : 0, "vis" : false, "color" : "555555", "bias" : 14 }, /* 43 */ { "x" : 150, "y" : 200, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "trait" : "kickOffBarrier", "vis" : false, "color" : "555555", "curve" : 0, "bias" : 14 }, /* 44 */ { "x" : 150, "y" : -200, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "trait" : "kickOffBarrier", "curve" : 0, "vis" : false, "color" : "555555", "bias" : 14 }, /* 45 */ { "x" : -150, "y" : -200, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "trait" : "kickOffBarrier", "vis" : false, "color" : "555555", "curve" : 0, "bias" : 14 }, /* 46 */ { "x" : -150, "y" : 200, "cMask" : ["red" ], "cGroup" : ["redKO" ], "trait" : "kickOffBarrier", "curve" : 0, "vis" : false, "color" : "555555" }, /* 47 */ { "x" : 0, "y" : 200, "cMask" : ["red" ], "cGroup" : ["redKO" ], "trait" : "kickOffBarrier", "vis" : false, "color" : "555555" }, /* 48 */ { "x" : -150, "y" : -200, "cMask" : ["red" ], "cGroup" : ["redKO" ], "trait" : "kickOffBarrier", "curve" : 0, "vis" : false, "color" : "555555" }, /* 49 */ { "x" : 0, "y" : -200, "cMask" : ["red" ], "cGroup" : ["redKO" ], "trait" : "kickOffBarrier", "vis" : false, "color" : "555555" }, /* 50 */ { "x" : 150, "y" : 200, "cMask" : ["blue" ], "cGroup" : ["blueKO" ], "trait" : "kickOffBarrier", "curve" : 0, "vis" : false, "color" : "555555" }, /* 51 */ { "x" : 0, "y" : 200, "cMask" : ["blue" ], "cGroup" : ["blueKO" ], "trait" : "kickOffBarrier", "vis" : false, "color" : "555555", "curve" : 0 }, /* 52 */ { "x" : 150, "y" : -200, "cMask" : ["blue" ], "cGroup" : ["blueKO" ], "trait" : "kickOffBarrier", "curve" : 0, "vis" : false, "color" : "555555" }, /* 53 */ { "x" : 0, "y" : -200, "cMask" : ["blue" ], "cGroup" : ["blueKO" ], "trait" : "kickOffBarrier", "vis" : false, "color" : "555555", "curve" : 0 }, /* 54 */ { "x" : -150, "y" : -200, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0 }, /* 55 */ { "x" : -150, "y" : -214, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0 }, /* 56 */ { "x" : 150, "y" : -200, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0 }, /* 57 */ { "x" : 150, "y" : -214, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0 }, /* 58 */ { "x" : 150, "y" : 200, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0 }, /* 59 */ { "x" : 150, "y" : 214, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0 }, /* 60 */ { "x" : -150, "y" : 200, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0 }, /* 61 */ { "x" : -150, "y" : 214, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0 }, /* 62 */ { "x" : -150, "y" : -214, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ] }, /* 63 */ { "x" : 150, "y" : -214, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ] }, /* 64 */ { "x" : -150, "y" : 214, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ] }, /* 65 */ { "x" : 150, "y" : 214, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ] } ], "segments" : [ { "v0" : 2, "v1" : 4, "bCoef" : 1.5, "cMask" : ["ball" ], "trait" : "line", "y" : 200 }, { "v0" : 3, "v1" : 5, "bCoef" : 1.5, "cMask" : ["ball" ], "trait" : "line", "y" : -200 }, { "v0" : 10, "v1" : 11, "trait" : "redLine" }, { "v0" : 11, "v1" : 12, "trait" : "redLine" }, { "v0" : 12, "v1" : 13, "trait" : "redLine" }, { "v0" : 14, "v1" : 15, "trait" : "blueLine" }, { "v0" : 15, "v1" : 16, "trait" : "blueLine" }, { "v0" : 16, "v1" : 17, "trait" : "blueLine" }, { "v0" : 6, "v1" : 7, "vis" : false, "color" : "555555", "cMask" : ["blue" ], "cGroup" : ["blueKO" ], "trait" : "kickOffBarrier", "x" : 150 }, { "v0" : 22, "v1" : 23, "vis" : false, "color" : "555555", "cMask" : ["red" ], "cGroup" : ["redKO" ], "trait" : "kickOffBarrier", "x" : -150 }, { "v0" : 26, "v1" : 27, "vis" : false, "color" : "555555", "bCoef" : 0, "cMask" : ["red","blue" ], "x" : 0 }, { "v0" : 34, "v1" : 35, "vis" : false, "color" : "555555", "bCoef" : 0, "cMask" : ["red","blue" ], "x" : 0 }, { "v0" : 36, "v1" : 37, "curve" : 0, "cMask" : ["c2" ], "cGroup" : ["c2" ], "trait" : "line", "x" : -150 }, { "v0" : 38, "v1" : 39, "curve" : 0, "cMask" : ["c2" ], "cGroup" : ["c2" ], "trait" : "line", "x" : 150 }, { "v0" : 40, "v1" : 41, "color" : "000000", "bCoef" : 3, "trait" : "net", "x" : 0 }, { "v0" : 42, "v1" : 43, "curve" : 0, "vis" : false, "color" : "555555", "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 14, "x" : -130, "y" : 200 }, { "v0" : 44, "v1" : 45, "curve" : 0, "vis" : false, "color" : "555555", "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 14, "x" : -130, "y" : -200 }, { "v0" : 46, "v1" : 47, "vis" : false, "color" : "555555", "cMask" : ["red" ], "cGroup" : ["redKO" ], "trait" : "kickOffBarrier", "x" : -130 }, { "v0" : 48, "v1" : 49, "vis" : false, "color" : "555555", "cMask" : ["red" ], "cGroup" : ["redKO" ], "trait" : "kickOffBarrier", "x" : -130, "y" : -200 }, { "v0" : 50, "v1" : 51, "curve" : 0, "vis" : false, "color" : "555555", "cMask" : ["blue" ], "cGroup" : ["blueKO" ], "trait" : "kickOffBarrier", "x" : 130 }, { "v0" : 52, "v1" : 53, "curve" : 0, "vis" : false, "color" : "555555", "cMask" : ["blue" ], "cGroup" : ["blueKO" ], "trait" : "kickOffBarrier", "x" : 130, "y" : -200 }, { "v0" : 54, "v1" : 55, "curve" : 0, "vis" : false, "color" : "555555", "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0, "x" : -150 }, { "v0" : 56, "v1" : 57, "curve" : 0, "vis" : false, "color" : "555555", "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0, "x" : 150 }, { "v0" : 58, "v1" : 59, "curve" : 0, "vis" : false, "color" : "555555", "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0, "x" : -150 }, { "v0" : 60, "v1" : 61, "curve" : 0, "vis" : false, "color" : "555555", "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0, "x" : 150 }, { "v0" : 62, "v1" : 63, "curve" : 0, "vis" : false, "color" : "555555", "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0, "y" : -214 }, { "v0" : 64, "v1" : 65, "curve" : 0, "vis" : false, "color" : "555555", "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0, "y" : 214 } ], "goals" : [ { "p0" : [10,-200 ], "p1" : [10,200 ], "team" : "blue" }, { "p0" : [-10,-200 ], "p1" : [-10,200 ], "team" : "red" } ], "discs" : [ { "radius" : 7, "invMass" : 5.6, "pos" : [0,0 ], "color" : "e9d923", "bCoef" : 0.25, "cMask" : ["c0" ], "cGroup" : ["c0","kick" ], "damping" : 0.991 }, { "radius" : 0.001, "pos" : [0,0 ], "color" : "transparent", "bCoef" : 3, "cMask" : ["c1" ], "cGroup" : ["c1","score" ] }, { "pos" : [0,210 ], "color" : "FFCCCC", "bCoef" : 0, "trait" : "netPost" }, { "pos" : [0,-210 ], "color" : "FFCCCC", "bCoef" : 0, "trait" : "netPost" }, { "radius" : 0.001, "pos" : [0,1000 ], "color" : "transparent", "cMask" : ["" ] }, { "radius" : 0.001, "pos" : [0,1000 ], "color" : "transparent", "cMask" : ["" ] } ], "planes" : [ { "normal" : [0,-1 ], "dist" : -500, "bCoef" : 0, "cMask" : ["red","blue" ] }, { "normal" : [0,1 ], "dist" : -500, "bCoef" : 0, "cMask" : ["red","blue" ] } ], "traits" : { "ballArea" : { "vis" : false, "bCoef" : 1, "cMask" : ["ball" ] }, "netPost" : { "radius" : 4, "invMass" : 0, "bCoef" : 0.5 }, "net" : { "vis" : true, "bCoef" : 0.1, "cMask" : ["red","blue" ], "colour" : "000000" }, "xNet" : { "vis" : false, "bCoef" : 0.1, "cMask" : ["red","blue" ] }, "line" : { "vis" : true, "cMask" : ["" ], "color" : "FFFFFF" }, "redLine" : { "vis" : true, "cMask" : ["" ], "color" : "FF4A4A" }, "blueLine" : { "vis" : true, "cMask" : ["" ], "color" : "6782FE" }, "kickOffBarrier" : { "vis" : false, "bCoef" : 0.1, "cGroup" : ["redKO","blueKO" ], "cMask" : ["red","blue" ] } }, "playerPhysics" : { "bCoef" : 0.75, "kickStrength" : 1, "invMass" : 0.5, "damping" : 0.96, "radius" : 15 }, "ballPhysics" : "disc0", "joints" : [ { "d0" : 4, "d1" : 5, "strength" : 0, "color" : "BF47D3" } ], "redSpawnPoints" : [ ], "blueSpawnPoints" : [ ], "canBeStored" : false, "kickOffReset" : "full", "cameraFollow" : "ball" }`
var V4 = `{ "name" : "Volleyball V4 | LeoZ", "width" : 450, "height" : 320, "spawnDistance" : 280, "bg" : { "type" : "hockey", "width" : 350, "height" : 220, "kickOffRadius" : 0, "cornerRadius" : 0 }, "maxViewWidth" : 2500, "vertexes" : [ /* 0 */ { "x" : 0, "y" : 220, "trait" : "ballArea", "curve" : -30 }, /* 1 */ { "x" : 0, "y" : -220, "trait" : "ballArea", "curve" : -30 }, /* 2 */ { "x" : -150, "y" : 220, "bCoef" : 1.5, "cMask" : ["ball" ], "trait" : "ballArea" }, /* 3 */ { "x" : -150, "y" : -220, "bCoef" : 1.5, "cMask" : ["ball" ], "trait" : "ballArea" }, /* 4 */ { "x" : 150, "y" : 220, "bCoef" : 1.5, "cMask" : ["ball" ], "trait" : "ballArea" }, /* 5 */ { "x" : 150, "y" : -220, "bCoef" : 1.5, "cMask" : ["ball" ], "trait" : "ballArea" }, /* 6 */ { "x" : 150, "y" : 220, "cMask" : ["blue" ], "cGroup" : ["blueKO" ], "trait" : "kickOffBarrier", "curve" : 0, "vis" : false, "color" : "555555" }, /* 7 */ { "x" : 150, "y" : -220, "cMask" : ["blue" ], "cGroup" : ["blueKO" ], "trait" : "kickOffBarrier", "vis" : false, "color" : "555555" }, /* 8 */ { "x" : 0, "y" : -230, "bCoef" : 1, "trait" : "net" }, /* 9 */ { "x" : 0, "y" : 230, "bCoef" : 1, "trait" : "net" }, /* 10 */ { "x" : -150, "y" : 220, "trait" : "redLine" }, /* 11 */ { "x" : -350, "y" : 220, "cMask" : ["blue" ], "trait" : "redLine", "curve" : 200, "vis" : true, "color" : "e9d923" }, /* 12 */ { "x" : -350, "y" : -220, "cMask" : ["blue" ], "trait" : "redLine", "curve" : 200, "vis" : true, "color" : "555555" }, /* 13 */ { "x" : -150, "y" : -220, "trait" : "redLine" }, /* 14 */ { "x" : 150, "y" : -220, "trait" : "blueLine" }, /* 15 */ { "x" : 350, "y" : -220, "cMask" : ["red" ], "trait" : "blueLine", "curve" : 200, "vis" : true, "color" : "e9d923" }, /* 16 */ { "x" : 350, "y" : 220, "cMask" : ["red" ], "trait" : "blueLine", "curve" : 200, "vis" : true, "color" : "e9d923" }, /* 17 */ { "x" : 150, "y" : 220, "trait" : "blueLine" }, /* 18 */ { "x" : -150, "y" : 220, "trait" : "ballArea" }, /* 19 */ { "x" : -150, "y" : -220, "trait" : "ballArea" }, /* 20 */ { "x" : 150, "y" : 220, "trait" : "ballArea" }, /* 21 */ { "x" : 150, "y" : -220, "trait" : "ballArea" }, /* 22 */ { "x" : -150, "y" : 220, "cMask" : ["red" ], "cGroup" : ["redKO" ], "trait" : "kickOffBarrier", "curve" : 0, "vis" : false, "color" : "555555" }, /* 23 */ { "x" : -150, "y" : -220, "cMask" : ["red" ], "cGroup" : ["redKO" ], "trait" : "kickOffBarrier", "vis" : false, "color" : "555555" }, /* 24 */ { "x" : 150, "y" : 220, "trait" : "ballArea" }, /* 25 */ { "x" : 150, "y" : -220, "trait" : "ballArea" }, /* 26 */ { "x" : 0, "y" : -230, "bCoef" : 0, "cMask" : ["red","blue" ], "color" : "555555", "vis" : false }, /* 27 */ { "x" : 0, "y" : -500, "bCoef" : 0, "cMask" : ["red","blue" ], "color" : "555555", "vis" : false }, /* 28 */ { "x" : 0, "y" : -230, "bCoef" : 3.75, "trait" : "net" }, /* 29 */ { "x" : 0, "y" : 230, "bCoef" : 3.75, "trait" : "net" }, /* 30 */ { "x" : -150, "y" : 220, "trait" : "ballArea" }, /* 31 */ { "x" : -150, "y" : -220, "trait" : "ballArea" }, /* 32 */ { "x" : 0.25, "y" : -230, "bCoef" : 1, "trait" : "net" }, /* 33 */ { "x" : 0.25, "y" : 230, "bCoef" : 1, "trait" : "net" }, /* 34 */ { "x" : 0, "y" : 230, "bCoef" : 0, "cMask" : ["red","blue" ], "color" : "555555", "vis" : false }, /* 35 */ { "x" : 0, "y" : 500, "bCoef" : 0, "cMask" : ["red","blue" ], "color" : "555555", "vis" : false }, /* 36 */ { "x" : -150, "y" : 220, "cMask" : ["c2" ], "cGroup" : ["c2" ], "trait" : "ballArea", "curve" : 0 }, /* 37 */ { "x" : -150, "y" : -220, "cMask" : ["c2" ], "cGroup" : ["c2" ], "trait" : "ballArea", "curve" : 0 }, /* 38 */ { "x" : 150, "y" : 220, "cMask" : ["c2" ], "cGroup" : ["c2" ], "trait" : "ballArea", "curve" : 0 }, /* 39 */ { "x" : 150, "y" : -220, "cMask" : ["c2" ], "cGroup" : ["c2" ], "trait" : "ballArea", "curve" : 0 }, /* 40 */ { "x" : 0, "y" : -230, "bCoef" : 3, "trait" : "net", "color" : "000000" }, /* 41 */ { "x" : 0, "y" : 230, "bCoef" : 3, "trait" : "net", "color" : "000000" }, /* 42 */ { "x" : -150, "y" : 220, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "trait" : "kickOffBarrier", "curve" : 0, "vis" : false, "color" : "555555", "bias" : 14 }, /* 43 */ { "x" : 150, "y" : 220, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "trait" : "kickOffBarrier", "vis" : false, "color" : "555555", "curve" : 0, "bias" : 14 }, /* 44 */ { "x" : 150, "y" : -220, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "trait" : "kickOffBarrier", "curve" : 0, "vis" : false, "color" : "555555", "bias" : 14 }, /* 45 */ { "x" : -150, "y" : -220, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "trait" : "kickOffBarrier", "vis" : false, "color" : "555555", "curve" : 0, "bias" : 14 }, /* 46 */ { "x" : -150, "y" : 220, "cMask" : ["red" ], "cGroup" : ["redKO" ], "trait" : "kickOffBarrier", "curve" : 0, "vis" : false, "color" : "555555" }, /* 47 */ { "x" : 0, "y" : 220, "cMask" : ["red" ], "cGroup" : ["redKO" ], "trait" : "kickOffBarrier", "vis" : false, "color" : "555555" }, /* 48 */ { "x" : -150, "y" : -220, "cMask" : ["red" ], "cGroup" : ["redKO" ], "trait" : "kickOffBarrier", "curve" : 0, "vis" : false, "color" : "555555" }, /* 49 */ { "x" : 0, "y" : -220, "cMask" : ["red" ], "cGroup" : ["redKO" ], "trait" : "kickOffBarrier", "vis" : false, "color" : "555555" }, /* 50 */ { "x" : 150, "y" : 220, "cMask" : ["blue" ], "cGroup" : ["blueKO" ], "trait" : "kickOffBarrier", "curve" : 0, "vis" : false, "color" : "555555" }, /* 51 */ { "x" : 0, "y" : 220, "cMask" : ["blue" ], "cGroup" : ["blueKO" ], "trait" : "kickOffBarrier", "vis" : false, "color" : "555555", "curve" : 0 }, /* 52 */ { "x" : 150, "y" : -220, "cMask" : ["blue" ], "cGroup" : ["blueKO" ], "trait" : "kickOffBarrier", "curve" : 0, "vis" : false, "color" : "555555" }, /* 53 */ { "x" : 0, "y" : -220, "cMask" : ["blue" ], "cGroup" : ["blueKO" ], "trait" : "kickOffBarrier", "vis" : false, "color" : "555555", "curve" : 0 }, /* 54 */ { "x" : -150, "y" : -220, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0 }, /* 55 */ { "x" : -150, "y" : -234, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0 }, /* 56 */ { "x" : 150, "y" : -220, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0 }, /* 57 */ { "x" : 150, "y" : -234, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0 }, /* 58 */ { "x" : 150, "y" : 220, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0 }, /* 59 */ { "x" : 150, "y" : 234, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0 }, /* 60 */ { "x" : -150, "y" : 220, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0 }, /* 61 */ { "x" : -150, "y" : 234, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0 }, /* 62 */ { "x" : -150, "y" : -234, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ] }, /* 63 */ { "x" : 150, "y" : -234, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ] }, /* 64 */ { "x" : -150, "y" : 234, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ] }, /* 65 */ { "x" : 150, "y" : 234, "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ] } ], "segments" : [ { "v0" : 2, "v1" : 4, "bCoef" : 1.5, "cMask" : ["ball" ], "trait" : "line", "y" : 200 }, { "v0" : 3, "v1" : 5, "bCoef" : 1.5, "cMask" : ["ball" ], "trait" : "line", "y" : -200 }, { "v0" : 10, "v1" : 11, "trait" : "redLine" }, { "v0" : 11, "v1" : 12, "trait" : "redLine" }, { "v0" : 12, "v1" : 13, "trait" : "redLine" }, { "v0" : 14, "v1" : 15, "trait" : "blueLine" }, { "v0" : 15, "v1" : 16, "trait" : "blueLine" }, { "v0" : 16, "v1" : 17, "trait" : "blueLine" }, { "v0" : 6, "v1" : 7, "vis" : false, "color" : "555555", "cMask" : ["blue" ], "cGroup" : ["blueKO" ], "trait" : "kickOffBarrier", "x" : 150 }, { "v0" : 22, "v1" : 23, "vis" : false, "color" : "555555", "cMask" : ["red" ], "cGroup" : ["redKO" ], "trait" : "kickOffBarrier", "x" : -150 }, { "v0" : 26, "v1" : 27, "vis" : false, "color" : "555555", "bCoef" : 0, "cMask" : ["red","blue" ], "x" : 0 }, { "v0" : 34, "v1" : 35, "vis" : false, "color" : "555555", "bCoef" : 0, "cMask" : ["red","blue" ], "x" : 0 }, { "v0" : 36, "v1" : 37, "curve" : 0, "cMask" : ["c2" ], "cGroup" : ["c2" ], "trait" : "line", "x" : -150 }, { "v0" : 38, "v1" : 39, "curve" : 0, "cMask" : ["c2" ], "cGroup" : ["c2" ], "trait" : "line", "x" : 150 }, { "v0" : 40, "v1" : 41, "color" : "000000", "bCoef" : 3, "trait" : "net", "x" : 0 }, { "v0" : 42, "v1" : 43, "curve" : 0, "vis" : false, "color" : "555555", "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 14, "x" : -130, "y" : 200 }, { "v0" : 44, "v1" : 45, "curve" : 0, "vis" : false, "color" : "555555", "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 14, "x" : -130, "y" : -200 }, { "v0" : 46, "v1" : 47, "vis" : false, "color" : "555555", "cMask" : ["red" ], "cGroup" : ["redKO" ], "trait" : "kickOffBarrier", "x" : -130 }, { "v0" : 48, "v1" : 49, "vis" : false, "color" : "555555", "cMask" : ["red" ], "cGroup" : ["redKO" ], "trait" : "kickOffBarrier", "x" : -130, "y" : -200 }, { "v0" : 50, "v1" : 51, "curve" : 0, "vis" : false, "color" : "555555", "cMask" : ["blue" ], "cGroup" : ["blueKO" ], "trait" : "kickOffBarrier", "x" : 130 }, { "v0" : 52, "v1" : 53, "curve" : 0, "vis" : false, "color" : "555555", "cMask" : ["blue" ], "cGroup" : ["blueKO" ], "trait" : "kickOffBarrier", "x" : 130, "y" : -200 }, { "v0" : 54, "v1" : 55, "curve" : 0, "vis" : false, "color" : "555555", "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0, "x" : -150 }, { "v0" : 56, "v1" : 57, "curve" : 0, "vis" : false, "color" : "555555", "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0, "x" : 150 }, { "v0" : 58, "v1" : 59, "curve" : 0, "vis" : false, "color" : "555555", "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0, "x" : -150 }, { "v0" : 60, "v1" : 61, "curve" : 0, "vis" : false, "color" : "555555", "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0, "x" : 150 }, { "v0" : 62, "v1" : 63, "curve" : 0, "vis" : false, "color" : "555555", "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0, "y" : -214 }, { "v0" : 64, "v1" : 65, "curve" : 0, "vis" : false, "color" : "555555", "cMask" : ["c0","c1" ], "cGroup" : ["c0","c1" ], "bias" : 0, "y" : 214 } ], "goals" : [ { "p0" : [10,-200 ], "p1" : [10,200 ], "team" : "blue" }, { "p0" : [-10,-200 ], "p1" : [-10,200 ], "team" : "red" } ], "discs" : [ { "radius" : 7, "invMass" : 5.6, "pos" : [0,0 ], "color" : "e9d923", "bCoef" : 0.25, "cMask" : ["c0" ], "cGroup" : ["c0","kick" ], "damping" : 0.991 }, { "radius" : 0.001, "pos" : [0,0 ], "color" : "transparent", "bCoef" : 3, "cMask" : ["c1" ], "cGroup" : ["c1","score" ] }, { "pos" : [0,230 ], "color" : "FFCCCC", "bCoef" : 0, "trait" : "netPost" }, { "pos" : [0,-230 ], "color" : "FFCCCC", "bCoef" : 0, "trait" : "netPost" }, { "radius" : 0.001, "pos" : [0,1000 ], "color" : "transparent", "cMask" : ["" ] }, { "radius" : 0.001, "pos" : [0,1000 ], "color" : "transparent", "cMask" : ["" ] } ], "planes" : [ { "normal" : [0,-1 ], "dist" : -500, "bCoef" : 0, "cMask" : ["red","blue" ] }, { "normal" : [0,1 ], "dist" : -500, "bCoef" : 0, "cMask" : ["red","blue" ] } ], "traits" : { "ballArea" : { "vis" : false, "bCoef" : 1, "cMask" : ["ball" ] }, "netPost" : { "radius" : 4, "invMass" : 0, "bCoef" : 0.5 }, "net" : { "vis" : true, "bCoef" : 0.1, "cMask" : ["red","blue" ], "colour" : "000000" }, "xNet" : { "vis" : false, "bCoef" : 0.1, "cMask" : ["red","blue" ] }, "line" : { "vis" : true, "cMask" : ["" ], "color" : "FFFFFF" }, "redLine" : { "vis" : true, "cMask" : ["" ], "color" : "FF4A4A" }, "blueLine" : { "vis" : true, "cMask" : ["" ], "color" : "6782FE" }, "kickOffBarrier" : { "vis" : false, "bCoef" : 0.1, "cGroup" : ["redKO","blueKO" ], "cMask" : ["red","blue" ] } }, "playerPhysics" : { "bCoef" : 0.75, "kickStrength" : 1, "invMass" : 0.5, "damping" : 0.96, "radius" : 15 }, "ballPhysics" : "disc0", "joints" : [ { "d0" : 4, "d1" : 5, "strength" : 0, "color" : "BF47D3" } ], "redSpawnPoints" : [ ], "blueSpawnPoints" : [ ], "canBeStored" : false, "kickOffReset" : "full", "cameraFollow" : "ball" }`
var map = V3
room.setCustomStadium(map);
room.setTeamsLock(true);
room.setScoreLimit(0);
room.setTimeLimit(0);
room.setKickRateLimit(15, 0, 0);
let playerPos = [ {x: width -30, y: 0}, {x: blockLine + 50, y: height - 40}, {x: blockLine + 50, y: -height + 40} ]

var gameStandardValues = { scorelimit: 8, ballNerfSpeed: 7, ballInvMass: 5.8, serviceMultiplicator: 10.75, pauseMultiplicator: 6.5, blockPower: 0.01, timeBall: 2.3, blockTime: 0.4, ballDamping: 0.991,  nerfSpeed1: 9, nerfSpeed2: 12, nerfDamping1: 0.982, nerfDamping2: 0.960 }
var gameValues = {}
gameValues = Object.assign(gameValues, gameStandardValues)

var scorelimit = 8;
var ballRadius = 7;
var playerRadius = 15;
var spawnDistance = 280;
var height = 200;
var width = 350;
var blockLine = 150;
var serviceOffset = 85;
var playerInvMass = 0.5;
var ballcolorstage = 1;
var ballInfo = {};
var stopNerf = true;
var scoreByTime = false;
var scoreByBlock = false;
var blockLineVisible = false;

var racismKeyWord = ["negr","macac","pret","banan","卍","卐","hitler"]
var racismNotKeyWord = ["prete"]
var blockedNames = ["卍","卐","hitler"]
let last10Log = []

// Registro _________________________________________________________________________________________________________________________________________________

/* let
prefixString = "!",
AccountsObject = {},
PlayerObject = {},
binIdString = "63a370b915ab31599e221c69",
apiKeyString = "$2b$10$gMiVebJ3RdCSmngY1UTbC.efUw6hePE6BuoV35FDqxvfnStkI.Rym";

let Commands = {
	register: (player, password)=>{
		if (AccountsObject[PlayerObject[player.id].name]) room.sendAnnouncement(`Você já está registrado.`, player.id);
		else {
			if (password == undefined) room.sendAnnouncement(`Você esqueceu de digitar a sua senha.`, player.id);
			else {
				if (password.length < 3) room.sendAnnouncement(`Sua senha deve ter pelo menos três dígitos.`, player.id);
				else {
					AccountsObject[PlayerObject[player.id].name] = { password: password, confirm: true };
					Request.put();
					room.sendAnnouncement(`Sua senha é (${password})`, player.id);
				}
			}
		}
	},
	login: (player, password)=>{
		if (!AccountsObject[PlayerObject[player.id].name]) room.sendAnnouncement(`Você não está registrado.`, player.id);
		else {
			if (AccountsObject[PlayerObject[player.id].name].confirm == true) room.sendAnnouncement(`Você já está logado na sua conta.`, player.id);
			else {
				if (password == undefined) room.sendAnnouncement(`Você esqueceu de digitar a sua senha.`, player.id);
				else {
					if (AccountsObject[PlayerObject[player.id].name].password != password) room.sendAnnouncement(`Senha errada.`, player.id);
					else {
						AccountsObject[PlayerObject[player.id].name].confirm = true;
						room.sendAnnouncement(`[${player.id}] ${player.name} confirmou que é ele mesmo.`, null);
					}
				}
			}
		}
	}
};

let Request = {
	get: ()=>{
		let xhr = new XMLHttpRequest();

		xhr.onreadystatechange = () => {
			if (xhr.readyState == XMLHttpRequest.DONE) AccountsObject = JSON.parse(xhr.responseText)["record"];
		};

		xhr.open("GET", `https://api.jsonbin.io/v3/b/${binIdString}/latest`, true);
		xhr.setRequestHeader("X-Master-Key", `${apiKeyString}`);
		xhr.send();
	},
	put: ()=>{
		let xhr = new XMLHttpRequest();

		xhr.open("PUT", `https://api.jsonbin.io/v3/b/${binIdString}`, true);
		xhr.setRequestHeader("Content-Type", "application/json");
		xhr.setRequestHeader("X-Master-Key", `${apiKeyString}`);
		xhr.send(JSON.stringify(AccountsObject));
	}
};

Request.get();
delete AccountsObject["key"];*/

// LOGS _________________________________________________________________________________________________________________________________________________

var embeds = []
var URL = "https://discord.com/api/webhooks/1086791119540592660/v02dkS_CpmKH5t1k2XfpjMZOWRvdv3h6dwVvE4SGxS0KIjOW_VqyVpEjyLvFxbdQkflj"
var avatar_url = "https://thumbs.dreamstime.com/z/retrato-do-tigre-com-chapéu-de-palha-85712359.jpg"
var botName = "Amendoim"
var URL_REC = "https://discord.com/api/webhooks/1086812844072374352/3yywQnt9QV_deta0cNiHiDxUvz8FUcX8CKKLRzylstNxux9-hOTBVX6NnkWT_z8wcNON"
var URL_Racism = "https://discord.com/api/webhooks/1154914590635855962/y9n4VG_gf-VexN50rLurqj_WlopKMo-Wc-f5Et47SVKohc0-V6psUGhRHfX6rjVJIoZ8"
if(newbies){
	URL = "https://discord.com/api/webhooks/1086790830070698054/HbYdgtNM5xY69kNZ_1WeqEIL1qwFMKWOUjswbJ7l6LlT3MUuSCvjz53PGfwxYlkwp5wu"
	avatar_url = "https://t4.ftcdn.net/jpg/05/09/06/95/360_F_509069517_c1d1qyDl7wT8Y8xjqpwZiFC4qySYbOTg.jpg"
	botName = "Melancia"
	URL_REC = "https://discord.com/api/webhooks/1086812949118718063/rkbaTRLZFaaEs61dmTW0UGkYEALPlj0J48q8AShyG5SYuRQ0Py3_aeaPmzlPDIc7lDrZ"
}

function logDiscord() {
	if(embeds.length == 0){return}
    const xhr = new XMLHttpRequest();
	sendEmbed = embeds.slice(0,10)
	params = {username: botName, avatar_url: avatar_url, embeds: sendEmbed}
	embeds = embeds.slice(sendEmbed.length)
    xhr.open("POST", URL);
    xhr.setRequestHeader("Content-Type", "application/json"); // formato json

		/**
		 * DISCORD WEBHOOK PARAMS
		 * https://birdie0.github.io/discord-webhooks-guide/index.html
		 */
	 
    xhr.send(JSON.stringify(params));
}

function logRacism(player,message) {
	last10Log.push(player.id + " | " + player.name + ": " + message)
	last10Log = last10Log.slice(-15)
	reportRacism = false
	
	playerMessage = message.replaceAll('1','i').replaceAll('@','a').replaceAll('4','a').replaceAll('3','e').replaceAll('&','e').replaceAll('k','c').replaceAll('q','c')
	for (var i = 0; i < racismKeyWord.length; i++) {
		if ( playerMessage.toLowerCase().includes(racismKeyWord[i]) ){
			for (var j = 0; j < racismNotKeyWord.length; j++) {
				if ( !playerMessage.toLowerCase().includes(racismNotKeyWord[j]) ){
					reportRacism = true
				}
			}		
		}
	}
	if(!reportRacism){return}
	
	last10Log[last10Log.length-1] = "$$%%&&" + last10Log[last10Log.length-1] + "&&%%$$"
	reportMessage = ""
	for (var i = 0; i < last10Log.length; i++) {
		reportMessage = reportMessage + last10Log[i] +"\n"
	}
	reportMessage = reportMessage.replaceAll('*','\\*').replaceAll('_','\\_').replaceAll('~','\\~').replaceAll('||','\\||').replaceAll('$$%%&&','__**').replaceAll('&&%%$$','**__')
	
	RacismLog = [ {description: "  🚨 POTENCIAL RACISMO 🚨\n⚠️ INVESTIGAR CONTEXTO ⚠️\n\n" + reportMessage, color: redcolor} ]
 
	const xhr = new XMLHttpRequest();	
	params = {username: botName, avatar_url: avatar_url, embeds: RacismLog, allowed_mentions: { "roles": ["1047214735910768711"] }, content: "<@&1047214735910768711>"}
    xhr.open("POST", URL_Racism);
    xhr.setRequestHeader("Content-Type", "application/json"); // formato json
    xhr.send(JSON.stringify(params));
}

function logPassword(password,role) {
	if(!newbies){
		roomType = "Nivel"
	}else{
		roomType = "Iniciante"
	}
	if(role == "mod"){
		const xhr = new XMLHttpRequest();
		params = {username: "Password changed", embeds: [ {description: `Sala ${roomType}\nA senha de MOD foi alterada para [ ${password} ]`, color: redcolor} ], avatar_url: "https://www.rd.com/wp-content/uploads/2020/02/GettyImages-901412996-scaled-e1650398409723.jpg?fit=700,1024"}
		xhr.open("POST", "https://discord.com/api/webhooks/1089350005149679736/eyDbT1FEfTgtETvh5ExBE_7ohb0xfQPJqV9nJqcQeaYcTDdpYMiLB9w70tTzHrh1m1Uw");
		xhr.setRequestHeader("Content-Type", "application/json"); // formato json
		xhr.send(JSON.stringify(params));
	}
	if(role == "helper"){
		const xhr = new XMLHttpRequest();
		params = {username: "Password changed", embeds: [ {description: `Sala ${roomType}\nA senha de HELPER foi alterada para [ ${password} ]`, color: redcolor} ], avatar_url: "https://www.rd.com/wp-content/uploads/2020/02/GettyImages-901412996-scaled-e1650398409723.jpg?fit=700,1024"}
		xhr.open("POST", "https://discord.com/api/webhooks/1089363400548700262/Do7hAEPc-edHSjz6whS_av_m45vzwPxOTpRyKPT1SK1Te84QAvSsm6Bp0dJ-kyErbPSZ");
		xhr.setRequestHeader("Content-Type", "application/json"); // formato json
		xhr.send(JSON.stringify(params));
	}
	if(role == "room"){
		description = `Sala ${roomType}\nA senha da SALA foi alterada para [ ${password} ]`
		if(password.length == 0){description = `Sala ${roomType}\nA senha da SALA foi resetada`}
		const xhr = new XMLHttpRequest();
		params = {username: "Password changed", embeds: [ {description: description, color: redcolor} ], avatar_url: "https://www.rd.com/wp-content/uploads/2020/02/GettyImages-901412996-scaled-e1650398409723.jpg?fit=700,1024"}
		xhr.open("POST", "https://discord.com/api/webhooks/1089350005149679736/eyDbT1FEfTgtETvh5ExBE_7ohb0xfQPJqV9nJqcQeaYcTDdpYMiLB9w70tTzHrh1m1Uw");
		xhr.setRequestHeader("Content-Type", "application/json"); // formato json
		xhr.send(JSON.stringify(params));
	}
}

var RecSent = false
var RecKey =  null
var RecCode = null
let clip = []
function sendRecDiscord(){
	if(RecSent){ return }
	if(	game.redScore == 0	&& game.blueScore == 0 && game.timeElapsed == 0 ){
		room.stopRecording()
		return
	}
    const form = new FormData();
    // Você pode fazer upload de até 8 MB de arquivo via webhook.
    // Argumento
    // Execução [ operação, nome, tipo ]
    form.append(
        "arquivo",
        new File([room.stopRecording()],
            `HBReplay-${getDate()}.hbr2`,
            {type: "text/plain"}
            )
        );
	scores = room.getScores()
    form.append("content", getPlayersStats(scores) );
	clip = []
//	if( > 0){
//		form.append("embeds",   ) );
//	}
	form.append("username", botName );
	form.append("avatar_url", avatar_url );

    const webhook = new XMLHttpRequest();
    webhook.open("POST", URL_REC);
    webhook.send(form);
	room.sendAnnouncement("🎥 A gravação da partida foi enviada para o discord. ID: " + RecCode,null,bluecolor)
	embeds.push( {description: "🎥 A gravação da partida foi enviada para o discord. ID: " + RecCode, color: bluecolor})
	RecSent = true
}

function startRec(){
	RecKey = Date.now()
	RecCode = convertToLetterCode(RecKey.toString().slice(2,-3))
	room.sendAnnouncement("🎥 A gravação da partida foi iniciada. ID: " + RecCode,null,bluecolor)
	embeds.push( {description: "🎥 A gravação da partida foi iniciada. ID: " + RecCode, color: bluecolor})
	room.startRecording()
	RecSent = false
}

// INTERVALS _________________________________________________________________________________________________________________________________________________

var clearIntervals = window.setTimeout(function() {}, 0)
while (clearIntervals--) {
    window.clearTimeout(clearIntervals);
	window.clearInterval(clearIntervals);
}

interval = setInterval(function () {
	room.sendAnnouncement("Digite !help para ver os comandos", null, bluecolor)
	room.sendAnnouncement("Junte-se a nossa comunidade do !discord para participar de campeonatos - " + discord, null, bluecolor)
}, 600000);

var info1 = null
var info2 = null
timeout2 = setTimeout(trigger2, 300000);
function trigger2() {
	interval2 = setInterval(function () {
		if(info1 != null){
			room.sendAnnouncement(info1, null, bluecolor)
		}
		if(info2 != null){
			room.sendAnnouncement(info2, null, bluecolor)
		}
	}, 600000);
}

interval3 = setInterval(function () {
	logDiscord()
}, 2000);

interval4 = setInterval(function () {
	if( (Date.now() > RecKey + 20*60000) && game.started){
		sendRecDiscord()
		startRec()
	}
}, 60000);

// FUNCTIONS _________________________________________________________________________________________________________________________________________________

function updateAdmin() {
	if (players.length == 0) return;
	if (players.filter(a => a.admin == true && a.afk == false).length > 0) return;
	if (players.filter(a => a.afk == false).length > 0) {
		room.setPlayerAdmin(players.filter(a => a.afk == false)[0].id, true)
	}
}

function afk(player){
	
	if(player.afk){
		players.find(a => a.id == player.id).afk = false
		room.sendAnnouncement("⚡️ " + player.name + " ficou ON", null, greencolor)
		embeds.push( {description: "⚡️ " + player.name + " ficou ON", color: greencolor})
	}else{
		if(game.started && player.team != 0){
			if( (room.getScores().red > 2 || room.getScores().blue > 2) && (players.filter(a => a.team == players.filter(a => a.id == player.id)[0].team).length/players.filter(a => a.team != 0).length <= 0.5 ) ){
				room.sendAnnouncement("Você não pode ficar AFK com a partida em andamento", player.id, yellowcolor, "bold", 2)
				return;
			}
		}
		players.find(a => a.id == player.id).afk = true
		room.setPlayerTeam(player.id,0)
		room.sendAnnouncement("💤 " + player.name + " ficou AFK", null, greencolor)		
		embeds.push( {description: "💤 " + player.name + " ficou AFK", color: greencolor})
		
	}
}

function clearResetPasswordTimeout() {
	if (typeof resetPasswordTimeout === 'undefined') {
		resetPasswordTimeout = 0;
	}
	clearTimeout(resetPasswordTimeout)
}

function isHelperListed(player) {
	if(players.find(a => a.id == player.id).mod == true){return}
	var helperList = playersLog.filter( b => (b.auth == player.auth || b.conn == player.conn) && b.helper == true )
	if (helperList.length > 0){
		room.setPlayerAdmin(player.id, true)
		players.find(a => a.id == player.id).helper = true
		room.sendAnnouncement("🔰 " + player.name + " logou como HELPER", null, helpercolor)
	}	
}

function isModListed(player) {
	var modList = playersLog.filter( b => (b.auth == player.auth || b.conn == player.conn) && b.mod == true )
	if (modList.length > 0){
		room.setPlayerAdmin(player.id, true)
		players.find(a => a.id == player.id).mod = true
		room.sendAnnouncement("⚜️ " + player.name + " logou como MOD", null, modcolor)
	}	
}

function isBanListed(player) {
	var banList = playersLog.filter( b => (b.auth == player.auth || b.conn == player.conn) && b.ban > Date.now() && b.mod != true)
	if (banList.length > 0){
		var banTime = Math.ceil( (Math.max(banList.map(o => o.ban)) - Date.now())/1000/60 )
		players.find(a => a.id == player.id).mute = Date.now() + 10*1000
		setTimeout(function () { room.kickPlayer(player.id, "Voce está banido. Aguarde " + banTime + " min", true) }, 200)
		setTimeout(function () { room.clearBans(player.id) }, 10000)
	}
}

function isMuteListed(player) {
	var muteList = playersLog.filter( b => (b.auth == player.auth || b.conn == player.conn) && b.mute > Date.now() && b.mod != true)
	if (muteList.length > 0){
		room.sendAnnouncement("Voce está mutado na sala", player.id, redcolor)
		var until = 0
		until = Math.max(muteList.map(o => o.mute))
		players.find(a => a.id == player.id).mute = until
	}
}

function isNameAllowed(player){
	playerName = player.name.toLowerCase().replaceAll('1','i').replaceAll('@','a').replaceAll('4','a').replaceAll('3','e').replaceAll('&','e')
	for (var i = 0; i < blockedNames.length; i++) {
		if ( playerName.includes(blockedNames[i]) ){
			setTimeout(function () { room.kickPlayer(player.id, "Nome proibido. Altere seu nome", false) }, 500)
		}
	}
}

function getDate(){
    let data = new Date(),
    dia=data.getDate().toString().padStart(2, '0'),
    mes=(data.getMonth()+1).toString().padStart(2, '0'),
    ano=data.getFullYear(),
    horas=data.getHours().toString().padStart(2, '0'),
    minutos=data.getMinutes().toString().padStart(2, '0');
    return `${dia}-${mes}-${ano}-${horas}h${minutos}m`;
}


function getScoresObjectTime(scores) {
    return Math.floor(Math.floor(scores/60)/10).toString()+Math.floor(Math.floor(scores/60)%10).toString()+":"+Math.floor(Math.floor(scores-(Math.floor(scores/60)*60))/10).toString()+Math.floor(Math.floor(scores-(Math.floor(scores/60)*60))%10).toString();
}

function getPlayersStats(scores){
    red = room.getPlayerList().filter((player)=>player.team==1);
    blue = room.getPlayerList().filter((player)=>player.team==2);
    printRed = red.map((player)=>{ return `:helmet_with_cross: ${player.name}\n` }).join('');
    printBlue = blue.map((player)=>{ return `:billed_cap: ${player.name}\n` }).join('');
	printClip = clip.map((a) => { return `> _Clip by_ **${a.name}** - Hax: ${a.inGameTime} / Replay: ${a.time} \n` }).join('');
	if(scores != null){
		getGameStats = [
			`**🔴 ${scores.red} x ${scores.blue} 🔵**\n\n${printRed}${printBlue}`+
			`Tempo: ${getScoresObjectTime(scores.time)}\n`+
			`Set: ${gameValues.scorelimit} pontos\n`+
			`ID: **${RecCode}**\n` +
			`Clip: ${printClip}`
		];
	}else{
		getGameStats = [
			`**🔴 ${game.redScore} x ${game.blueScore} 🔵**\n\n${printRed}${printBlue}`+	
			`Tempo: ${getScoresObjectTime(game.timeElapsed)}\n`+
			`Set: ${gameValues.scorelimit} pontos\n`+
			`ID: **${RecCode}**\n` +
			`Clips: \n${printClip}`
		];
	}
    return getGameStats;
}

function hypo(x1, y1, x2, y2) {
	return Math.sqrt(Math.pow(x1 - x2, 2) + Math.pow(y1 - y2, 2));
}

function interp(x, y, r) {
	return (1 - r) * x + r * y
}

function hexToString(hex) {
  var str = "";
  for (var i = 0; i < hex.length; i += 2) {
    var charCode = parseInt(hex.substr(i, 2), 16);
    str += String.fromCharCode(charCode);
  }
  return str;
}

function convertToLetterCode(num) {
	/*
	* Converts a big number into a letter code.
	*
	* @param {number} num - The number to convert.
	* @returns {string} - The letter code corresponding to the number.
	*/
	const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
	const base = letters.length;
	let result = "";

	while (num > 0) {
	const remainder = (num - 1) % base;
	result = letters[remainder] + result;
	num = Math.floor((num - 1) / base);
	}
	if(!newbies){
		result = "N" + result
	}else{
		result = "I" + result
	}

	return result;
}


function maxSpeed() {
	ballInfo = room.getDiscProperties(0);
	var speed = hypo(0, 0, ballInfo.xspeed, ballInfo.yspeed)
	speed = speed.toFixed(1)
	if (speed * ballInfo.damping > gameValues.ballNerfSpeed) {
		if (game.service == false) {
			stopNerf = false;			
			if( speed * ballInfo.damping > gameValues.nerfSpeed1){
				speed1 = gameValues.nerfSpeed1
				speed2 = gameValues.nerfSpeed2
				damping1 = gameValues.nerfDamping1
				damping2 = gameValues.nerfDamping2
			}else{
				speed1 = gameValues.ballNerfSpeed
				speed2 = gameValues.nerfSpeed1
				damping1 = gameValues.ballDamping
				damping2 = gameValues.nerfDamping1
			}			
			nerfRatio = (speed - speed1) / (speed2 - speed1)
			room.setDiscProperties(0, { damping: interp(damping1, damping2, nerfRatio) })
		}
	} else {
		if (stopNerf == false) {
			room.setDiscProperties(0, { damping: gameValues.ballDamping })
		}
		stopNerf = true;
	}
}


function isEqual(object1, object2) {
	const keys1 = Object.keys(object1);
	const keys2 = Object.keys(object2);
	if (keys1.length !== keys2.length) {
		return false;
	}
	for (const key of keys1) {
		const val1 = object1[key];
		const val2 = object2[key];
		const areObjects = isObject(val1) && isObject(val2);
		if (
			areObjects && !deepEqual(val1, val2) ||
			!areObjects && val1 !== val2
		) {
			return false;
		}
	}
	return true;
}

function isObject(object) {
	return object != null && typeof object === 'object';
}

function changePlayerRadius(playerRadius) {
	inGameList = players.filter(a => a.team != 0)
	for (var i = 0; i < inGameList.length; i++) {
		room.setPlayerDiscProperties(inGameList[i].id, { radius: playerRadius })
	}
}

function chat(player, message) {
	var player = players.filter(a => a.id == player.id)[0]
	var name = player.name
	var chatId = player.id + " | "
	var messagecolor = chatcolor;
	if (player.afk) {
		chatId = player.id + " 💤 "
		messagecolor = afkcolor
	}
	if (player.helper) {
		chatId = player.id + " 🔰 "
		messagecolor = helpercolor
		if (player.afk) {
			chatId = player.id + " 💤🔰 "
		}
	}
	if (player.mod) {
		chatId = player.id + " ⚜️ "
		messagecolor = modcolor
		if (player.afk) {
			chatId = player.id + " 💤⚜️ "
		}
	}
	room.sendAnnouncement( chatId + name + ": " + message, null, messagecolor)
	embeds.push( {description: chatId + name + ": " + message, color: messagecolor})
}

function mention(player, message) {
	var player = players.filter(a => a.id == player.id)[0]
	var name = player.name
	var chatId = player.id + " | "
	var mention = message.substring(message.indexOf("@") + 1, message.concat(" ").indexOf(" ", message.indexOf("@")))
	var messagecolor = whitecolor;
	if (player.afk) {
		chatId = player.id + " 💤 "
		messagecolor = afkcolor
	}
	if (player.helper) {
		chatId = player.id + " 🔰 "
		messagecolor = helpercolor
		if (player.afk) {
			chatId = player.id + " 💤🔰 "
		}
	}
	if (player.mod) {
		chatId = player.id + " ⚜️ "
		messagecolor = modcolor
		if (player.afk) {
			chatId = player.id + " 💤⚜️ "
		}
	}
	var target = players.filter(a => a.mention == mention)
	for (var i = 0; i < target.length; i++) {
		room.sendAnnouncement( chatId + name + ": " + message, target[i].id, messagecolor, "bold", 2)
	}
	var notTarget = players.filter(a => a.mention != mention)
	for (var i = 0; i < notTarget.length; i++) {
		room.sendAnnouncement( chatId + name + ": " + message, notTarget[i].id, messagecolor)
	}
	embeds.push( {description: chatId + name + ": " + message, color: messagecolor})
}

function private(player, message) {
	var player = players.filter(a => a.id == player.id)[0]
	var name = player.name
	var private = message.substring(message.indexOf("#") + 1, message.concat(" ").indexOf(" ", message.indexOf("#")))
	message = message.substring(message.indexOf(" "))
	var messagecolor = redcolor;
	var target = players.filter(a => a.id == private)[0]
	if(target != undefined){
		if( message.includes("@") && message.substring(message.indexOf("@") + 1, message.concat(" ").indexOf(" ", message.indexOf("@"))) == target.mention ){
			room.sendAnnouncement( "(" + target.id + ") " + player.id + " 💬 " + name + ": " + message, target.id, messagecolor, "bold", 2)
		} else {
			room.sendAnnouncement( "(" + target.id + ") " + player.id + " 💬 " + name + ": " + message, target.id, messagecolor, "bold")
		}
		if(target.id != player.id){
			room.sendAnnouncement( "(" + target.id + ") " + player.id + " 💬 " + name + ": " + message, player.id, messagecolor)
		}
		embeds.push( {description: "(" + target.id + ") " + player.id + " 💬 " + name + ": " + message, color: messagecolor})
	}else{
		room.sendAnnouncement( "Não foi identificado um jogador com #id igual a \'" + private + "\'", player.id, messagecolor)	
	}
}

function teamchat(player,message){
	var teamchat = room.getPlayerList().filter(a => a.team == player.team)
	for (var i = 0; i < teamchat.length; i++) {
		room.sendAnnouncement(player.id + " 🎧 " + player.name + ": " + message.substring(1), teamchat[i].id, yellowcolor, "bold", 2);
	}
	embeds.push( {description: player.id + " 🎧 " + player.name + ": " + message.substring(1), color: yellowcolor})
}

function command(player, message) {

	// BYE BYE
	if (message == "!bb") {
		room.kickPlayer(player.id, "Volte sempre!", false, null)
		return false;
	}

	// SHOWCONFIG
	if (message == "!config" && player.mod == true) {
		if (isEqual(gameValues, gameStandardValues)) {
			info = "⚙️ PADRÃO: "
		} else {
			info = "⚙️ CUSTOM: "
		}
		room.sendAnnouncement(info + "ScoreLimit (SL): " + gameValues.scorelimit + " | TimeBall (TB): " + gameValues.timeBall + "s | BlockTime (BT): " + gameValues.blockTime + "s | ballDamping (BD): " + gameValues.ballDamping, player.id, bluecolor)
		room.sendAnnouncement(info + "KickStrength (KS): " + gameValues.ballInvMass + " | ServiceStrength (SS): " + gameValues.serviceMultiplicator + " | PauseStrength (PS): " + gameValues.pauseMultiplicator + " | BlockPower (BP): " + gameValues.blockPower, player.id, bluecolor, "normal", 0)
		room.sendAnnouncement(info + "NerfSpeed (NS0): " + gameValues.ballNerfSpeed + ", (NS1): " + gameValues.nerfSpeed1 + ", (NS2): " + gameValues.nerfSpeed2 + " | NerfDamping (ND1): " + gameValues.nerfDamping1 + ", (ND2): " + gameValues.nerfDamping2, player.id, bluecolor, "normal", 0)
		return false;
		

	}

	// RESETCONFIG
	if (message == "!resetconfig" && player.mod == true) {
		room.sendAnnouncement("⚙️ Você resetou as config para o padrão", player.id, bluecolor, "normal", 0)
		if (gameValues.scorelimit != gameStandardValues.scorelimit) {
			room.sendAnnouncement("⚙️ ScoreLimit - Setado para " + gameStandardValues.scorelimit + " por " + player.name, null, bluecolor)
		}
		gameValues = Object.assign(gameValues, gameStandardValues)
		scorelimit = gameValues.scorelimit

		return false;
	}


	//SL
	if (message.substring(0, 3).toUpperCase() == "!SL") {
		if (player.mod) {
			if (message.charAt(3) == " " && message.length > 4 && !message.includes(".") && !message.includes(",")) {
				SL = message.substring(4).replaceAll(",", ".")
				SL = SL.replaceAll(" ", "")
				if (isNaN(SL * 1)) {
					room.sendAnnouncement("⚙️ ScoreLimit - Input errado", player.id, bluecolor)
				}
				room.sendAnnouncement("⚙️ ScoreLimit - Setado para " + SL + " por " + player.name, null, bluecolor)
				gameValues.scorelimit = SL * 1
				scorelimit = SL * 1
				return false;
			} else {
				room.sendAnnouncement("⚙️ ScoreLimit - Input errado", player.id, bluecolor)
			}
		} else {
			room.sendAnnouncement("⚙️ Voce não possui MOD", player.id, bluecolor)
		}
	}

	//TB
	if (message.substring(0, 3).toUpperCase() == "!TB") {
		if (player.mod) {
			if (message.charAt(3) == " " && message.length > 4) {
				TB = message.substring(4).replaceAll(",", ".")
				TB = TB.replaceAll(" ", "")
				if (isNaN(TB * 1)) {
					room.sendAnnouncement("⚙️ TimeBall - Input errado", player.id, bluecolor)
				}
				room.sendAnnouncement("⚙️ TimeBall - Setado para: " + TB, player.id, bluecolor)
				gameValues.timeBall = TB * 1
				return false;
			} else {
				room.sendAnnouncement("⚙️ TimeBall - Input errado", player.id, bluecolor)
			}
		} else {
			room.sendAnnouncement("⚙️ Voce não possui MOD", player.id, bluecolor)
		}
	}

	//BT
	if (message.substring(0, 3).toUpperCase() == "!BT") {
		if (player.mod) {
			if (message.charAt(3) == " " && message.length > 4) {
				BT = message.substring(4).replaceAll(",", ".")
				BT = BT.replaceAll(" ", "")
				if (isNaN(BT * 1)) {
					room.sendAnnouncement("⚙️ BlockTime - Input errado", player.id, bluecolor)
				}
				room.sendAnnouncement("⚙️ BlockTime - Setado para: " + BT, player.id, bluecolor)
				gameValues.blockTime = BT * 1
				return false;
			} else {
				room.sendAnnouncement("⚙️ BlockTime - Input errado", player.id, bluecolor)
			}
		} else {
			room.sendAnnouncement("⚙️ Voce não possui MOD", player.id, bluecolor)
		}
	}

	//NS0
	if (message.substring(0, 4).toUpperCase() == "!NS0") {
		if (player.mod) {
			if (message.charAt(4) == " " && message.length > 5) {
				NS0 = message.substring(4).replaceAll(",", ".")
				NS0 = NS0.replaceAll(" ", "")
				if (isNaN(NS0 * 1)) {
					room.sendAnnouncement("⚙️ NerfSpeed0 - Input errado", player.id, bluecolor)
				}
				room.sendAnnouncement("⚙️ NerfSpeed0 - Setado para: " + NS0, player.id, bluecolor)
				gameValues.ballNerfSpeed = NS0 * 1
				return false;
			} else {
				room.sendAnnouncement("⚙️ NerfSpeed0 - Input errado", player.id, bluecolor)
			}
		} else {
			room.sendAnnouncement("⚙️ Voce não possui MOD", player.id, bluecolor)
		}
	}
	
	//NS1
	if (message.substring(0, 4).toUpperCase() == "!NS1") {
		if (player.mod) {
			if (message.charAt(4) == " " && message.length > 5) {
				NS1 = message.substring(5).replaceAll(",", ".")
				NS1 = NS1.replaceAll(" ", "")
				if (isNaN(NS1 * 1)) {
					room.sendAnnouncement("⚙️ NerfSpeed1 - Input errado", player.id, bluecolor)
				}
				room.sendAnnouncement("⚙️ NerfSpeed1 - Setado para: " + NS1, player.id, bluecolor)
				gameValues.nerfSpeed1 = NS1 * 1
				return false;
			} else {
				room.sendAnnouncement("⚙️ NerfSpeed1 - Input errado", player.id, bluecolor)
			}
		} else {
			room.sendAnnouncement("⚙️ Voce não possui MOD", player.id, bluecolor)
		}
	}
	
	//NS2
	if (message.substring(0, 4).toUpperCase() == "!NS2") {
		if (player.mod) {
			if (message.charAt(4) == " " && message.length > 5) {
				NS2 = message.substring(5).replaceAll(",", ".")
				NS2 = NS2.replaceAll(" ", "")
				if (isNaN(NS2 * 1)) {
					room.sendAnnouncement("⚙️ NerfSpeed2 - Input errado", player.id, bluecolor)
				}
				room.sendAnnouncement("⚙️ NerfSpeed2 - Setado para: " + NS2, player.id, bluecolor)
				gameValues.nerfSpeed2 = NS2 * 1
				return false;
			} else {
				room.sendAnnouncement("⚙️ NerfSpeed2 - Input errado", player.id, bluecolor)
			}
		} else {
			room.sendAnnouncement("⚙️ Voce não possui MOD", player.id, bluecolor)
		}
	}
	
	//BD
	if (message.substring(0, 3).toUpperCase() == "!BD") {
		if (player.mod) {
			if (message.charAt(3) == " " && message.length > 4) {
				BD = message.substring(4).replaceAll(",", ".")
				BD = BD.replaceAll(" ", "")
				if (isNaN(BD * 1)) {
					room.sendAnnouncement("⚙️ BallDamping - Input errado", player.id, bluecolor)
				}
				room.sendAnnouncement("⚙️ BallDamping - Setado para: " + BD, player.id, bluecolor)
				gameValues.ballDamping = BD * 1
				return false;
			} else {
				room.sendAnnouncement("⚙️ BallDamping - Input errado", player.id, bluecolor)
			}
		} else {
			room.sendAnnouncement("⚙️ Voce não possui MOD", player.id, bluecolor)
		}
	}
	
	//ND1
	if (message.substring(0, 4).toUpperCase() == "!ND1") {
		if (player.mod) {
			if (message.charAt(4) == " " && message.length > 5) {
				ND1 = message.substring(5).replaceAll(",", ".")
				ND1 = ND1.replaceAll(" ", "")
				if (isNaN(ND1 * 1)) {
					room.sendAnnouncement("⚙️ NerfDamping1 - Input errado", player.id, bluecolor)
				}
				room.sendAnnouncement("⚙️ NerfDamping1 - Setado para: " + ND1, player.id, bluecolor)
				gameValues.nerfDamping1 = ND1 * 1
				return false;
			} else {
				room.sendAnnouncement("⚙️ NerfDamping1 - Input errado", player.id, bluecolor)
			}
		} else {
			room.sendAnnouncement("⚙️ Voce não possui MOD", player.id, bluecolor)
		}
	}
	
	//ND2
	if (message.substring(0, 4).toUpperCase() == "!ND2") {
		if (player.mod) {
			if (message.charAt(4) == " " && message.length > 5) {
				ND2 = message.substring(5).replaceAll(",", ".")
				ND2 = ND2.replaceAll(" ", "")
				if (isNaN(ND2 * 1)) {
					room.sendAnnouncement("⚙️ NerfDamping2 - Input errado", player.id, bluecolor)
				}
				room.sendAnnouncement("⚙️ NerfDamping2 - Setado para: " + ND2, player.id, bluecolor)
				gameValues.nerfDamping2 = ND2 * 1
				return false;
			} else {
				room.sendAnnouncement("⚙️ NerfDamping2 - Input errado", player.id, bluecolor)
			}
		} else {
			room.sendAnnouncement("⚙️ Voce não possui MOD", player.id, bluecolor)
		}
	}

	//KS
	if (message.substring(0, 3).toUpperCase() == "!KS") {
		if (player.mod) {
			if (message.charAt(3) == " " && message.length > 4) {
				KS = message.substring(4).replaceAll(",", ".")
				KS = KS.replaceAll(" ", "")
				if (isNaN(KS * 1)) {
					room.sendAnnouncement("⚙️ KickStrength - Input errado", player.id, bluecolor)
				}
				room.sendAnnouncement("⚙️ KickStrength - Setado para: " + KS, player.id, bluecolor)
				gameValues.ballInvMass = KS * 1
				return false;
			} else {
				room.sendAnnouncement("⚙️ KickStrength - Input errado", player.id, bluecolor)
			}
		} else {
			room.sendAnnouncement("⚙️ Voce não possui MOD", player.id, bluecolor)
		}
	}

	//SS
	if (message.substring(0, 3).toUpperCase() == "!SS") {
		if (player.mod) {
			if (message.charAt(3) == " " && message.length > 4) {
				SS = message.substring(4).replaceAll(",", ".")
				SS = SS.replaceAll(" ", "")
				if (isNaN(SS * 1)) {
					room.sendAnnouncement("⚙️ ServiceStrength - Input errado", player.id, bluecolor)
				}
				room.sendAnnouncement("⚙️ ServiceStrength - Setado para: " + SS, player.id, bluecolor)
				gameValues.serviceMultiplicator = SS * 1
				return false;
			} else {
				room.sendAnnouncement("⚙️ ServiceStrength - Input errado", player.id, bluecolor)
			}
		} else {
			room.sendAnnouncement("⚙️ Voce não possui MOD", player.id, bluecolor)
		}
	}

	//PS
	if (message.substring(0, 3).toUpperCase() == "!PS") {
		if (player.mod) {
			if (message.charAt(3) == " " && message.length > 4) {
				PS = message.substring(4).replaceAll(",", ".")
				PS = PS.replaceAll(" ", "")
				if (isNaN(PS * 1)) {
					room.sendAnnouncement("⚙️ PauseStrength - Input errado", player.id, bluecolor)
				}
				room.sendAnnouncement("⚙️ PauseStrength - Setado para: " + PS, player.id, bluecolor)
				gameValues.pauseMultiplicator = PS * 1
				return false;
			} else {
				room.sendAnnouncement("⚙️ PauseStrength - Input errado", player.id, bluecolor)
			}
		} else {
			room.sendAnnouncement("⚙️ Voce não possui MOD", player.id, bluecolor)
		}
	}
	
	//BP
	if (message.substring(0, 3).toUpperCase() == "!BP") {
		if (player.mod) {
			if (message.charAt(3) == " " && message.length > 4) {
				BP = message.substring(4).replaceAll(",", ".")
				BP = BP.replaceAll(" ", "")
				if (isNaN(BP * 1)) {
					room.sendAnnouncement("⚙️ blockPower - Input errado", player.id, bluecolor)
				}
				room.sendAnnouncement("⚙️ blockPower - Setado para: " + BP, player.id, bluecolor)
				gameValues.blockPower = BP * 1
				return false;
			} else {
				room.sendAnnouncement("⚙️ blockPower - Input errado", player.id, bluecolor)
			}
		} else {
			room.sendAnnouncement("⚙️ Voce não possui MOD", player.id, bluecolor)
		}
	}

	// DISCORD CHANGE
	if (message.startsWith("!discord http")) {
		if (player.mod) {
			discord = message.substring(9)
			room.sendAnnouncement("⚙️ Discord - Setado para [ " + discord + " ]", player.id, bluecolor)
		} else {
			room.sendAnnouncement("⚙️ Voce não possui MOD", player.id, bluecolor)
		}
	}
	
	// DISCORD CHANGE
	if (message.startsWith("!discord discord.gg")) {
		if (player.mod) {
			discord = message.substring(9)
			room.sendAnnouncement("⚙️ Discord - Setado para [ " + discord + " ]", player.id, bluecolor)
		} else {
			room.sendAnnouncement("⚙️ Voce não possui MOD", player.id, bluecolor)
		}
	}

	// PASSWORD
	if (message.substring(0, 9).toLowerCase() == "!password") {
		if (player.mod) {
			if (message.charAt(9) == " " && message.length > 10) {
				pass = message.substring(10).replaceAll(" ", "")
				if (pass.length == 0) {
					room.sendAnnouncement("⚙️ Password - Resetado", player.id, bluecolor)
					room.setPassword(null)
					password = null
					logPassword("","room")
					embeds.push( {description: player.id + " | " + player.name + " resetou a senha da SALA", color: redcolor})
					clearResetPasswordTimeout()
				} else {
					room.sendAnnouncement("⚙️ Password - Setado para [ " + pass + " ]", player.id, bluecolor)
					room.setPassword(pass)
					password = pass
					logPassword(password,"room")
					embeds.push( {description: player.id + " | " + player.name + " trocou a senha da SALA para [ " + password + " ]", color: redcolor})
					clearResetPasswordTimeout()
				}
			} else {
				room.sendAnnouncement("⚙️ Password - Input errado", player.id, bluecolor)
			}
		} else {
			room.sendAnnouncement("⚙️ Voce não possui MOD", player.id, bluecolor)
		}
	}

	// MODPASSWORD
	if (message.startsWith("!modpassword !")) {
		if (player.mod) {
			var modpasswordMessage = message.substring(13).replaceAll(" ", "")
			if (modpasswordMessage.length == 1) {
				room.sendAnnouncement("⚙️ MOD Password - Input errado", player.id, bluecolor)
				return
			}else{
				room.sendAnnouncement("⚙️ MOD Password - Setado para [ " + modpasswordMessage + " ]", player.id, bluecolor)
				modpassword = modpasswordMessage				
				logPassword(modpassword,"mod")
				
				embeds.push( {description: player.id + " | " + player.name + " trocou a senha de MOD", color: redcolor})
				playersLog.map(a => a.mod = false)
			}
		}else{
			room.sendAnnouncement("Você não tem permissão para trocar a senha de moderador", player.id, bluecolor)
		}
	}
	
	// HELPERPASSWORD
	if (message.startsWith("!helperpassword !")) {
		if (player.mod) {
			var helperpasswordMessage = message.substring(16).replaceAll(" ", "")
			if (helperpasswordMessage.length == 1) {
				room.sendAnnouncement("⚙️ HELPER Password - Input errado", player.id, bluecolor)
				return
			}else{
				room.sendAnnouncement("⚙️ HELPER Password - Setado para [ " + helperpasswordMessage + " ]", player.id, bluecolor)
				helperpassword = helperpasswordMessage		
				logPassword(helperpassword,"helper")
				
				embeds.push( {description: player.id + " | " + player.name + " trocou a senha de HELPER para [ " + helperpasswordMessage + " ]", color: redcolor})
				playersLog.map(a => a.helper = false)
			}
		}else{
			room.sendAnnouncement("Você não tem permissão para trocar a senha de helper", player.id, bluecolor)
		}
	}

	// FAIR
	if (message.substring(0, 5).toLowerCase() == "!fair") {
		if (message.toLowerCase() == "!fair") {
			room.sendAnnouncement("⚙️ FAIR: Digite !fair \'time\' para fazer ponto para o time selecionado. Times: \'red\', \'blue\'", player.id, yellowcolor)
			return false;
		}
		if (player.admin == false) {
			room.sendAnnouncement("⚙️ FAIR: Você não possui ADM", player.id, yellowcolor)
			return false;
		}
		if (game.score == true) {
			room.sendAnnouncement("⚙️ FAIR: Não é possivel executar o comando no momento. Espere o saque", player.id, yellowcolor)
			return false;
		}
		if (game.started == false) {
			room.sendAnnouncement("⚙️ FAIR: Não é possivel executar o comando no momento. Espere a partida começar", player.id, yellowcolor)
			return false;
		}
		if (message.charAt(5) == " ") {
			team = message.substring(6).toLowerCase()
			switch (team) {
				case "red":
					game.score = true
					scorelimit += 1
					scoreForced(1)
					break;

				case "blue":
					game.score = true
					scorelimit += 1
					scoreForced(2)
					break;

				default:
					room.sendAnnouncement("⚙️ FAIR: Time não identificado. Utilize \'!fair red\' ou \'!fair blue\'", player.id, yellowcolor)
					return false;
			}
		} else {
			room.sendAnnouncement("⚙️ FAIR: Time não identificado. Utilize \'!fair red\' ou \'!fair blue\'", player.id, yellowcolor)
			return false;
		}
		room.sendAnnouncement("⚙️ " + player.name + " usou !fair " + team + " e estendeu o SET para " + scorelimit.toString() + " PONTOS", null, yellowcolor, "bold", 2)
		embeds.push( {description: "⚙️ " + player.name + " usou !fair " + team + " e estendeu o SET para " + scorelimit.toString() + " PONTOS", color: yellowcolor})
		return false;
	}

	// INFO
	if (message.substring(0, 5).toLowerCase() == "!info") {
		if (player.mod) {
			if (message == "!info"){
				room.sendAnnouncement("⚙️ Escreva !info1 ou !info2 e digite a mensagem ao lado", player.id, bluecolor)
				return
			}
			if (message == "!info1"){
				room.sendAnnouncement("⚙️ Info1: " + info1, player.id, bluecolor)
				return
			}
			if (message == "!info2"){
				room.sendAnnouncement("⚙️ Info2: " + info2, player.id, bluecolor)
				return
			}

			if (message.charAt(6) == " " && message.length > 7 && (message.charAt(5) == 1 || message.charAt(5) == 2)) {
				info = message.substring(7)
				if (info.replaceAll(" ", "").length == 0) {
					room.sendAnnouncement("⚙️ Info" + message.charAt(5) + " - Resetado", player.id, bluecolor)
					switch (message.charAt(5)) {
					case "1":
						info1 = null
						break;

					case "2":
						info2 = null
						break;
					}
				} else {
					feedback = "⚙️ Info" + message.charAt(5) + " - Setado para [ " + info + " ]"
					room.sendAnnouncement(feedback, player.id, bluecolor)					

					switch (message.charAt(5)) {
					case "1":
						info1 = info
						break;

					case "2":
						info2 = info
						break;
					}	
				}			
			} else {
				room.sendAnnouncement("⚙️ Info - Input errado", player.id, bluecolor)
			}
			
		} else {
			room.sendAnnouncement("⚙️ Voce não possui MOD", player.id, bluecolor)
		}
	}


	// HELP
	if (message == "!help" || message == "!ajuda") {
		help = "Comandos: !afk, !afks, !bb, !discord, !rec, !clip"
		if (player.admin == true) {
			help += ", !rr, !fair, !clear, !v2, !v3, !v4"
		}
		room.sendAnnouncement(help, player.id, bluecolor)
		if (player.mod == true) {
			help2 = "Comandos: !password, !info, !ban, !mute, !unban, !unmute, !banidos, !mutados, !ultimos"
			room.sendAnnouncement(help2, player.id, bluecolor)
		}
		return false;
	}

	// REC
	
	if (message == "!rec" ) {
		room.sendAnnouncement("🎥 Rec ID: " + RecCode, player.id, bluecolor)
		return false;
	}
	
	// CLIP
	
	if (message == "!clip" || message == "!gif" ) {
		if(game.started == false){
			room.sendAnnouncement("🎥 A partida não está em andamento. Aguarde o começo dela", player.id, yellowcolor)
			return false;
		}
		clip.push( {name: player.name, time: getScoresObjectTime(Date.now()/1000 - RecKey/1000), inGameTime: getScoresObjectTime(room.getScores().time) } )
		room.sendAnnouncement( "🎥 " + player.name + " salvou um clip usando !clip - Rec ID: " + RecCode, null, yellowcolor, "bold")		
		return false;
	}
	
	// DISCORD
	if (message == "!disc" || message == "!dc" || message == "!discord") {
		room.sendAnnouncement("Entre no nossa comunidade do discord: " + discord, player.id, bluecolor)
		return false;
	}

	// MOD LOGIN
	if (message == modpassword) {
		room.setPlayerAdmin(player.id, true)
		players.find(a => a.id == player.id).mod = true
		playersLog.filter( b => (b.auth == player.auth || b.conn == player.conn) ).map(a => a.mod = true)
		room.sendAnnouncement("⚜️ " + player.name + " logou como MOD", null, modcolor)
		embeds.push( {description: "⚜️ " + player.name + " logou como MOD", color: modcolor})
		return false;
	}
	
	// HELPER LOGIN
	if (message == helperpassword) {
		room.setPlayerAdmin(player.id, true)
		players.find(a => a.id == player.id).helper = true
		playersLog.filter( b => (b.auth == player.auth || b.conn == player.conn) ).map(a => a.helper = true)
		room.sendAnnouncement("🔰 " + player.name + " logou como HELPER", null, helpercolor)
		embeds.push( {description: "🔰 " + player.name + " logou como HELPER", color: helpercolor})
		return false;
	}

	// CLEAR
	if (message == "!clear") {
		if (player.admin == true) {
			room.clearBans()
			room.sendAnnouncement("✔️ " + player.name + " limpou os bans", null, greencolor)
			embeds.push( {description: "✔️ " + player.name + " limpou os bans", color: greencolor})
		} else { room.sendAnnouncement("Você precisa ser um administrador para limpar os bans.", player.id, bluecolor) }
		return false;
	}
	
	if (message == "!rr") {
		if (player.admin == true) {
			room.stopGame()
			setTimeout(function () { 
				room.startGame()
				room.sendAnnouncement(player.name + " resetou a partida", null, yellowcolor, "bold", 2)
				embeds.push( {description: player.name + " resetou a partida", color: yellowcolor})
			}, 500)
		} else { room.sendAnnouncement("Você precisa ser um administrador para resetar a partida", player.id, bluecolor) }
		return false;
	}

	// MAP CHANGE
	if ((message == "!v2" || message == "!V2") && player.admin == true) {
		room.stopGame()
		map = V2
		room.setCustomStadium(map);
		room.sendAnnouncement(player.name + " selecionou o mapa V2 digitando !v2", null, bluecolor)
		embeds.push( {description: player.name + " selecionou o mapa V2 digitando !v2", color: bluecolor})
		height = 160;
		serviceOffset = 85;
		gameValues.serviceMultiplicator = 10.75;
		return false;
	}
	if ((message == "!v3" || message == "!V3") && player.admin == true) {
		room.stopGame()
		map = V3
		room.setCustomStadium(map);
		room.sendAnnouncement(player.name + " selecionou o mapa V3 digitando !v3", null, bluecolor)
		embeds.push( {description: player.name + " selecionou o mapa V3 digitando !v3", color: bluecolor})
		height = 200;
		serviceOffset = 100;
		gameValues.serviceMultiplicator = 10.75;
		return false;
	}
	if ((message == "!v4" || message == "!V4") && player.admin == true) {
		room.stopGame()
		map = V4
		room.setCustomStadium(map);
		room.sendAnnouncement(player.name + " selecionou o mapa V4 digitando !v4", null, bluecolor)
		embeds.push( {description: player.name + " selecionou o mapa V4 digitando !v4", color: bluecolor})
		height = 220;
		serviceOffset = 100;
		gameValues.serviceMultiplicator = 10.75;
		return false;
	}

	// AFK
	if (message == "!afk") {
		afk(player)
		updateAdmin()
		return false;
	}
	
	// AFKS
	if (message == "!afks") {
		var afkList = players.filter( a => a.afk == true )
		if (afkList.length > 0){
			var afkPlayers = ""
			for(var i = 0; i < afkList.length ; i++) {
				afkPlayers = afkPlayers + "[ " + afkList[i].id + " | " +  afkList[i].name + " ], "
			}
			afkPlayers = "⚙️ Players afk: " +  afkPlayers.slice(0,-2)
			room.sendAnnouncement(afkPlayers, player.id, bluecolor)								
		} else {
			room.sendAnnouncement("⚙️ Não há players afk", player.id, bluecolor)	
		}
		return false;
	}

	if (message == "!ultimos") {
		if (player.mod) {
			var lastList = playersLog.filter( b => b.inRoom == false ).slice(-10).reverse()
			if (lastList.length > 0){
				var lastPlayers = ""
				for(var i = 0; i < lastList.length ; i++) {
					lastPlayers = lastPlayers + "[ " + lastList[i].id + " | " +  lastList[i].name + " ], "
				}
				lastPlayers = "⚙️ Ultimos 10 players: " +  lastPlayers.slice(0,-2)
				room.sendAnnouncement(lastPlayers, player.id, bluecolor)								
			} else {
				room.sendAnnouncement("⚙️ Não há ultimo player", player.id, bluecolor)	
			}
		} else {
			room.sendAnnouncement("⚙️ Você precisar ser MOD para usar essse comando", player.id, bluecolor)
		}
		return false;
	}

	if (message == "!banidos") {
		if (player.mod) {
			var bannedList = playersLog.filter( b => b.ban > Date.now() && b.mod != true )
			if (bannedList.length > 0){
				var bannedPlayers = ""
				for(var i = 0; i < bannedList.length ; i++) {
					bannedPlayers = bannedPlayers + "[ " + bannedList[i].id + " | " +  bannedList[i].name + " - " + Math.ceil( (bannedList[i].ban - Date.now())/1000/60/60) + "h ], "
				}
				bannedPlayers = "⚙️ Players banidos: " +  bannedPlayers.slice(0,-2)
				room.sendAnnouncement(bannedPlayers, player.id, bluecolor)								
			} else {
				room.sendAnnouncement("⚙️ Não há players banidos", player.id, bluecolor)	
			}
		} else {
			room.sendAnnouncement("⚙️ Você precisar ser MOD para usar essse comando", player.id, bluecolor)
		}
		return false;
	}

	if (message == "!mutados") {
		if (player.mod) {
			var muteList = playersLog.filter( b => b.mute > Date.now() && b.mod != true )
			if (muteList.length > 0){
				var mutedPlayers = ""
				for(var i = 0; i < muteList.length ; i++) {
					mutedPlayers = mutedPlayers + "[ " + muteList[i].id + " | " +  muteList[i].name + " - " + Math.ceil( (muteList[i].mute - Date.now())/1000/60) + "min ], "
				}
				mutedPlayers = mutedPlayers.slice(0,-2)
				room.sendAnnouncement("⚙️ Players mutados: " + mutedPlayers, player.id, bluecolor)	
			} else {
				room.sendAnnouncement("⚙️ Não há players mutados", player.id, bluecolor)	
			}
		} else {
			room.sendAnnouncement("⚙️ Você precisar ser MOD para usar essse comando", player.id, bluecolor)
		}
	}

	//BAN
	if (message.startsWith("!ban")) {
		if (player.mod) {
			if (message.charAt(4) == " ") {
				if(message.length > 5){
					banId = message.substring(5).replaceAll(" ", "")
					banId = banId.replaceAll("#", "") * 1
					
					bannedPlayer = playersLog.filter(a => a.id == banId)[0]
					if(bannedPlayer == undefined){
						room.sendAnnouncement("⚙️ Ban - Player não encontrado", player.id, bluecolor)
						return
					}
					room.kickPlayer(banId, "Banido por 2 dias", true)
					var until = Date.now() + 86400000*2
					playersLog.find(a => a.id == banId).ban = until
					room.sendAnnouncement("⚙️ O moderador " + player.name + " baniu o player " + bannedPlayer.id + " | " + bannedPlayer.name + " por 2 dias", null, greencolor, "bold", 2)
					embeds.push( {description: "⚙️ O moderador " + player.name + " baniu o player " + bannedPlayer.id + " | " + bannedPlayer.name + " por 2 dias", color: greencolor})
					setTimeout(function () { room.clearBans(banId) }, 1000)
				}else{
					room.sendAnnouncement("⚙️ Ban - Input errado", player.id, bluecolor)
				}
			}
		} else {
			room.sendAnnouncement("⚙️ Você não tem permissão para banir", player.id, bluecolor)
		}
	}
	
	//LONGBAN
	if (message.startsWith("!longban")) {
		if (player.mod) {
			if (message.charAt(8) == " ") {
				if(message.length > 9){
					banId = message.substring(9).replaceAll(" ", "")
					banId = banId.replaceAll("#", "") * 1
					
					bannedPlayer = playersLog.filter(a => a.id == banId)[0]
					if(bannedPlayer == undefined){
						room.sendAnnouncement("⚙️ Ban - Player não encontrado", player.id, bluecolor)
						return
					}
					room.kickPlayer(banId, "Banido por 5 dias", true)
					var until = Date.now() + 86400000*5
					playersLog.find(a => a.id == banId).ban = until
					room.sendAnnouncement("⚙️ O moderador " + player.name + " baniu o player " + bannedPlayer.id + " | " + bannedPlayer.name + " por 5 dias", null, greencolor, "bold", 2)
					embeds.push( {description: "⚙️ O moderador " + player.name + " baniu o player " + bannedPlayer.id + " | " + bannedPlayer.name + " por 5 dias", color: greencolor})
					setTimeout(function () { room.clearBans(banId) }, 1000)
				}else{
					room.sendAnnouncement("⚙️ Ban - Input errado", player.id, bluecolor)
				}
			}
		} else {
			room.sendAnnouncement("⚙️ Você não tem permissão para banir", player.id, bluecolor)
		}
	}
	
	//UNBAN

	if (message.startsWith("!unban")) {
		if (player.mod) {
			if (message.charAt(6) == " " && message.length > 7) {
				banId = message.substring(7).replaceAll(" ", "")
				banId = banId.replaceAll("#", "") * 1
				
				bannedPlayer = playersLog.filter(a => a.id == banId)[0]
				if(bannedPlayer == undefined){
					room.sendAnnouncement("⚙️ Unban - Player não encontrado", player.id, bluecolor)
					return
				}
				playersLog.filter( b => (b.auth == bannedPlayer.auth || b.conn == bannedPlayer.conn) && b.ban > Date.now() ).map(a => a.ban = null)
				room.sendAnnouncement("⚙️ O moderador " + player.name + " desbaniu o player " + bannedPlayer.id + " | " + bannedPlayer.name, null, greencolor, "bold", 2)
				embeds.push( {description: "⚙️ O moderador " + player.name + " desbaniu o player " + bannedPlayer.id + " | " + bannedPlayer.name, color: greencolor})
				room.clearBan(banId*1)
			}else{
				room.sendAnnouncement("⚙️ Unban - Input errado", player.id, bluecolor)
			}
		} else {
			room.sendAnnouncement("⚙️ Você não tem permissão para desbanir", player.id, bluecolor)
		}
	}
	
		//MUTAR
	if (message.startsWith("!mute")) {
		if (player.mod) {
			if (message.charAt(5) == " ") {
				if(message.length > 6){
					muteId = message.substring(6).replaceAll(" ", "")
					muteId = muteId.replaceAll("#", "") * 1
					
					mutedPlayer = playersLog.filter(a => a.id == muteId)[0]
					if(mutedPlayer == undefined){
						room.sendAnnouncement("⚙️ Mute - Player não encontrado", player.id, bluecolor)
						return
					}
					var until = Date.now() + 600000
					playersLog.find(a => a.id == muteId).mute = until
					if( players.filter(a => a.id == muteId)[0] != undefined){
						players.find(a => a.id == muteId).mute = until					
					}
					room.sendAnnouncement("⚙️ O moderador " + player.name + " mutou o player " + mutedPlayer.id + " | " + mutedPlayer.name + " por 10 minutos", null, greencolor, "bold", 2)
					embeds.push( {description: "⚙️ O moderador " + player.name + " mutou o player " + mutedPlayer.id + " | " + mutedPlayer.name + " por 10 minutos", color: greencolor})
				} else {
					room.sendAnnouncement("⚙️ Mute - Input errado", player.id, bluecolor)
				}
			}
		} else {
			room.sendAnnouncement("⚙️ Você não tem permissão para mutar", player.id, bluecolor)
		}
	}
	
	
	//DESMUTAR

	if (message.startsWith("!unmute")) {
		if (player.mod) {
			if (message.charAt(7) == " " && message.length > 8) {
				muteId = message.substring(8).replaceAll(" ", "")
				muteId = muteId.replaceAll("#", "") * 1
				
				mutedPlayer = playersLog.filter(a => a.id == muteId)[0]
				if(mutedPlayer == undefined){
					room.sendAnnouncement("⚙️ Unmute - Player não encontrado", player.id, bluecolor)
					return
				}
				playersLog.filter( b => (b.auth == mutedPlayer.auth || b.conn == mutedPlayer.conn) && b.mute > Date.now() ).map(a => a.mute = null)
				room.sendAnnouncement("⚙️ O moderador " + player.name + " desmutou o player " + mutedPlayer.id + " | " + mutedPlayer.name, null, greencolor, "bold", 2)
				embeds.push( {description: "⚙️ O moderador " + player.name + " desmutou o player " + mutedPlayer.id + " | " + mutedPlayer.name, color: greencolor})
			}else{
				room.sendAnnouncement("⚙️ Unmute - Input errado", player.id, bluecolor)
			}
		} else {
			room.sendAnnouncement("⚙️ Você não tem permissão para desmutar", player.id, bluecolor)
		}
	}
	
}

function getPlayerService(){
	for(var i = 1; i <= 2 ; i++) {
		teamPlayers = players.filter(a => a.team == i)
		if( teamPlayers.length == 3 ){
			for(var j = 0; j < teamPlayers.length ; j++) {
				position = room.getPlayer(teamPlayers[j].id).position
				teamPlayers[j].x = position.x
				teamPlayers[j].y = position.y
			}
			id0 = teamPlayers.filter( a => Math.abs(a.x) == Math.max(...teamPlayers.map(o => Math.abs(o.x)) ) )[0].id
			players.find(a => a.id == id0).pos = 0
			teamPlayers.find(a => a.id == id0).pos = 0
			id1 = teamPlayers.filter( a => a.y == Math.max(...teamPlayers.filter(a => a.pos == null).map(o => o.y) ) )[0].id
			players.find(a => a.id == id1).pos = 1
			teamPlayers.find(a => a.id == id0).pos = 0
			id2 = teamPlayers.filter( a => a.pos == null )[0].id
			players.find(a => a.id == id2).pos = 2
		}else{
			for(var j = 0; j < teamPlayers.length ; j++) {
				players.find(a => a.id == teamPlayers[j].id).pos = null
			}
		}
	}
}

function setPlayerService(){
	for(var i = 1; i <= 2 ; i++) {
		teamPlayers = players.filter(a => a.team == i && a.pos != null)
		if( teamPlayers.length == 3 ){
			for(var j = 0; j < teamPlayers.length ; j++) {
				room.setPlayerDiscProperties(teamPlayers[j].id, { x: playerPos[teamPlayers[j].pos].x * (i*2-3), y: playerPos[teamPlayers[j].pos].y })
				players.find(a => a.id == teamPlayers[j].id).pos = null
			}		
		}else{
			for(var j = 0; j < teamPlayers.length ; j++) {
				players.find(a => a.id == teamPlayers[j].id).pos = null
			}
		}
	}
}

function setBallService(pos) {
	room.setDiscProperties(0, { invMass: gameValues.serviceMultiplicator, damping: gameValues.ballDamping, radius: ballRadius, x: pos, y: serviceOffset * ((Math.floor(Math.random() * 2) + 1) * 2 - 3), xspeed: 0, yspeed: 0 })
	room.setDiscProperties(0, { color: graycolor, cGroup: cf.c0 })
	ballcolorstage = 1;
	if (room.getScores() != null) {
		if (room.getScores().red == 0 && room.getScores().blue == 0) {
			setTimeout(function () { room.setDiscProperties(0, { color: ballcolor, cGroup: cf.c0 | cf.kick }) }, 4000)
		} else {
			setTimeout(function () { room.setDiscProperties(0, { color: ballcolor, cGroup: cf.c0 | cf.kick }) }, 3000)
		}
	}
}

function setService(teamID) {
	game.mode = "service"
	game.service = true;
	game.teamID = teamID;
	game.touchCount = 2;
	game.inGameTime = null;
	game.lastKickID = 0;
	game.lastKickID2 = 0;
	game.ballSide = teamID * 2 - 3
	gameInfos.rallyStart = Number((room.getScores().time).toFixed(1))
	gameInfos.rallyTouchCount = 0;
	gameInfos.rallyBlockCount = 0;
	scoreByTime = false;
	scoreByBlock = false;
	setBallService((width + 20) * (game.teamID * 2 - 3))
	room.setDiscProperties(1, { x: 0, y: 0, xspeed: 0, yspeed: 0 })
}

function score(teamID) {
	if (game.mode == "score" || game.mode == "service") { return }
	room.setDiscProperties(1, { x: 0, y: 0, xspeed: 25 * (teamID * -2 + 3), yspeed: 0 })
	setTimeout(function () { room.setDiscProperties(1, { x: 0, y: 0, xspeed: 25 * (teamID * -2 + 3), yspeed: 0 }) }, 250)
	game.inGameTime = null;
	game.touchCount = 0;
	game.teamID = teamID;
}

function scoreForced(teamID) {
	if (game.mode == "score") {
		return
	}
	room.setDiscProperties(0, { x: 0, y: 0, xspeed: 0, yspeed: 0.01, color: graycolor, cGroup: cf.c0 })
	room.setDiscProperties(1, { x: 0, y: 0, xspeed: 25 * (teamID * -2 + 3), yspeed: 0 })
	setTimeout(function () { room.setDiscProperties(1, { x: 0, y: 0, xspeed: 25 * (teamID * -2 + 3), yspeed: 0 }) }, 250)
	game.inGameTime = null;
	game.touchCount = 0;
	game.teamID = teamID;
	setTimeout(function () { scoreForced(teamID) }, 250)
}

function showBlockLine(side){
	blockLineVisible = true;
	room.setDiscProperties(4, { x: side*blockLine, y: height })
	room.setDiscProperties(5, { x: side*blockLine, y: -height })
}


function hideBlockLine(){
	blockLineVisible = false;
	room.setDiscProperties(4, { x: 0, y: 1000 })
	room.setDiscProperties(5, { x: 0, y: 1000 })	
	
}

function isOut() {
	if (game.mode == "service" || game.mode == null) { return }
	if (game.score == true) { return }

	if( !( game.touchCount == 0 && game.inGameTime != null )  ){
		if(blockLineVisible){
			hideBlockLine()
		}
		if ( Math.abs(ballInfo.x) > (width + ballRadius + 2) || Math.abs(ballInfo.y) > (height + ballRadius + 2) ) {
			if (game.score == false) {
				game.score = true
			}
			score((ballInfo.x / Math.abs(ballInfo.x) - 3) / (-2))
		}
	}else{
		if(!blockLineVisible){
			showBlockLine(-(game.teamID*2-3))	
		}
		if( ballInfo.x/(game.teamID*2-3) < 0 ){
			if ( Math.abs(ballInfo.x) > (blockLine + ballRadius) || Math.abs(ballInfo.y) > (height + ballRadius + 2) ) {
				if (game.score == false) {
					game.score = true
				}
				score((ballInfo.x / Math.abs(ballInfo.x) - 3) / (-2))
				scoreByBlock = true
			}
		} else {
			if ( Math.abs(ballInfo.x) > (width + ballRadius + 2) || Math.abs(ballInfo.y) > (height + ballRadius + 2) ) {
				if (game.score == false) {
					game.score = true
				}
				score((ballInfo.x / Math.abs(ballInfo.x) - 3) / (-2))
			}			
		}
	}
}


function isTime() {
	if (game.inGameTime == null) { return }
	if (game.score == true) { return }
	var time = room.getScores().time
	if (game.inGameTime < time) {
		if (ballInfo.x == 0) { return }
		if (game.score == false) {
			game.score = true
			room.setDiscProperties(0, { cGroup: cf.c0, color: graycolor })
			scoreByTime = true;
		}
		score((ballInfo.x / Math.abs(ballInfo.x) - 3) / (-2))
	}
	if (ballcolorstage == 1 && (game.inGameTime - 1 < time)) {
		room.setDiscProperties(0, { color: orangecolor })
		ballcolorstage += 1;
	}
}


function checkTouch(player) {

	if (game.mode == "score") { return }
	if (game.score == true) { return }
	if (game.mode == "service") {
		setTimeout(function () { game.mode = "rally", room.setDiscProperties(0, { invMass: gameValues.ballInvMass }) }, 100)
	}
	room.setDiscProperties(0, { invMass: gameValues.ballInvMass, color: ballcolor })
	gameInfos.rallyTouchCount += 1;
	room.setPlayerAvatar(player.id,"🏐")
	setTimeout(function () {
		room.setPlayerAvatar(player.id)
	}, 500)
	
	if (player.team == game.teamID) {
		if (player.id == game.lastKickID) {
			if (players.filter(a => a.team == player.team).length > 1) {
				room.sendAnnouncement("🚫 FALTA: 2 toques na bola por " + player.name + " 🚫", null, orangecolor)
				game.score = true
				score(player.team * -1 + 3)
			}
		}
		game.lastKickID2 = game.lastKickID
		game.lastKickID = player.id
		game.touchCount += 1;
		if (game.touchCount > 3) {
			game.score = true
			if (game.service) {
				room.sendAnnouncement("🚫 FALTA: Erro de saque 🚫", null, orangecolor)
				setTimeout(function () { score(player.team * -1 + 3) }, 1000)
			} else {
				room.sendAnnouncement("🚫 FALTA: 4 toques na bola 🚫", null, orangecolor)
			}
			score(player.team * -1 + 3)
		}
		
		if ( (game.inGameTime - gameValues.timeBall + 0.3 >= room.getScores().time) && game.touchCount == 0 ) {
			room.setDiscProperties(0, { color: purplecolor })
			room.setPlayerAvatar(player.id,"🟣")	
			game.touchCount = 0;		
			game.lastKickID = 0;
			game.lastKickID2 = player.id
		}	
		
	} else {
		var allowBlock = true
		if (game.touchCount == 0 || game.service) {
			allowBlock = false
		}
		game.lastKickID2 = game.lastKickID
		game.lastKickID = player.id
		game.teamID = player.team
		game.touchCount = 1;
		game.service = false
		if (allowBlock) {
			var ballspeed = room.getDiscProperties(0)
			var playerx = room.getPlayerDiscProperties(player.id).x
			var ballx = ballspeed.x
			
			
			if ((Math.abs(playerx) > Math.abs(ballx)) && (Math.abs(ballx) < (blockLine - ballRadius))) {
				if ((game.inGameTime - gameValues.timeBall + gameValues.blockTime >= room.getScores().time) || (ballx / playerx < 0)) {
					var bally = ballspeed.y
					var playery = room.getPlayerDiscProperties(player.id).y
					if(playery - bally == 0){playery = playery + 0.00000001}

					xgrav = gameValues.blockPower * Math.cos(Math.atan2(bally-playery,ballx-playerx));
					ygrav = gameValues.blockPower * Math.sin(Math.atan2(bally-playery,ballx-playerx));
					
					if (game.lastKickID == player.id){
						room.setDiscProperties(0, { xgravity: xgrav, ygravity: ygrav })
						setTimeout(function () { room.setDiscProperties(0, { xgravity: 0, ygravity: 0 }) } ,100)
					}				
					room.setDiscProperties(0, { color: purplecolor })
					room.sendAnnouncement("🛡️ BLOQUEIO de " + player.name + " 🛡️", null, purplecolor)		
					room.setPlayerAvatar(player.id,"🟣")	
					game.touchCount = 0;
					game.lastKickID = 0;
					game.lastKickID2 = player.id
					gameInfos.rallyBlockCount += 1;
				}
			}
		}
	}
	ballcolorstage = 1;
	game.inGameTime = room.getScores().time + gameValues.timeBall;
	game.timeElapsed = room.getScores().time;
}


function checkBallSide() {
	if (game.mode == "score") { return }
	if (game.score == true) { return }
	if (game.mode == "service") {
		if (Math.abs(ballInfo.x) < (width + ballRadius) && Math.abs(ballInfo.y) < (height + ballRadius) && game.touchCount >= 3) {
			game.mode = "rally"
			room.setDiscProperties(0, { invMass: gameValues.ballInvMass })
		}
		return
	}
	if (ballInfo.x == 0) { return }
	var side = (ballInfo.x / Math.abs(ballInfo.x))
	if (game.ballSide != side) {
		if ((game.touchCount == 0)) {
			ballcolorstage = 1;
		} else {
			room.setDiscProperties(0, { color: ballcolor })
			ballcolorstage = 1;
		}
		game.ballSide = side;
		game.inGameTime = room.getScores().time + gameValues.timeBall;
		game.timeElapsed = room.getScores().time;
	}
}



// EVENTS _________________________________________________________________________________________________________________________________________________


room.onPlayerJoin = function (player) {

	player.joinTime = Date.now()
	player.afk = false
	player.mention = player.name.replaceAll(" ", "_")
	player.mod = false
	player.helper = false
	player.mute = null
	player.ban = null
	player.inRoom = true
	player.pos = null
	player.ip = hexToString(player.conn)
	player.account = { login: false }
	players.push(player)
	playersLog.push(player)
	playersLog = playersLog.filter(a => ( a.joinTime > Date.now() - 1 * 86400000 ) || ( a.ban > Date.now() ) || ( (a.mod == true || a.helper == true) && a.joinTime > Date.now() - 2 * 86400000 ) )
	updateAdmin()
	room.sendAnnouncement("Seja bem-vindo ao BORE 🏐, " + player.name, player.id, bluecolor, "bold", 1)
	room.sendAnnouncement("Faça parte da nossa comunidade do !discord: " + discord, player.id, bluecolor, "normal", 0)
	isModListed(player)
	isHelperListed(player)
	isBanListed(player)
	isMuteListed(player)
	isNameAllowed(player)
	embeds.push( {description: "Player joined: " + player.id + " | " + player.name + "\nauth: " + player.auth + "\nconn: " + player.conn + "\nip: " + player.ip, color: haxcolor})
	if ( password != null ){
		clearResetPasswordTimeout()
	}
}

room.onPlayerLeave = function (player) {
	player = players.filter(a => a.id == player.id)[0]
	playersLog.find(a => a.id == player.id).inRoom = false
	
	// PAUSAR QUANDO SAIR UM PLAYER DE UM TIME COM A PARTIDA EM ANDAMENTO
	if ((player.team != 0) && (game.started) && (players.filter(a => a.team == player.team).length / players.filter(a => a.team != 0).length <= 0.5)) {
		room.pauseGame(true);
	}
	players = players.filter(a => a.id != player.id)
	
	// REMOVER DO LOG PLAYERS COM MAIS DE 1 DIAS E SEM BAN
	playersLog = playersLog.filter(a => ( a.joinTime > Date.now() - 1 * 86400000 ) || ( a.ban > Date.now() ) || ( (a.mod == true || a.helper == true) && a.joinTime > Date.now() - 2 * 86400000 ) )
	if ( (game.started) && (players.filter(a => a.afk == false).length == 0) ) {
		room.stopGame();
	}
	
	
	// RESETAR SENHA APÓS 10 MINUTOS SEM PLAYER
	if ( (players.filter(a => a.afk == false).length == 0) && (password != null) ){
		clearResetPasswordTimeout()
		resetPasswordTimeout = setTimeout(function () {
			if ( (players.filter(a => a.afk == false).length == 0) && (password != null) ){
				room.setPassword(null)
				password = null
				logPassword("","room")
				embeds.push( {description: "O BOT resetou a senha da SALA", color: redcolor})
			}
		}, 10*60*1000)
	}
	updateAdmin()
	embeds.push( {description: "Player left: " + player.id + " | " + player.name + "\nauth: " + player.auth + "\nconn: " + player.conn + "\nip: " + player.ip, color: haxcolor})
}

room.onPlayerKicked = function (kickedPlayer, reason, ban, byPlayer) {
	if(ban){embedsKick = "banned"}else{embedsKick = "kicked"}
	if(byPlayer == null){
		embeds.push( {description: "Player kicked: " + kickedPlayer.id + " | " + kickedPlayer.name + " was " + embedsKick + " by BOT. " + reason, color: haxcolor})
		return
	}
	if(kickedPlayer.id == byPlayer.id){
		room.clearBan(kickedPlayer.id)
		return;
	}
	byPlayer = players.filter(a => a.id == byPlayer.id)[0]
	kickedPlayer = playersLog.filter(a => a.id == kickedPlayer.id)[0]
	embeds.push( {description: "Player kicked: " + kickedPlayer.id + " | " + kickedPlayer.name + " was " + embedsKick + "." + reason + "\nby " + byPlayer.id + " | " + byPlayer.name + "\nauth: " + byPlayer.auth + "\nconn: " + byPlayer.conn + "\nip: " + byPlayer.ip, color: haxcolor})
	if(ban){
		if(kickedPlayer.mod || kickedPlayer.helper){
			room.clearBan(kickedPlayer.id)
			if( !byPlayer.mod && !byPlayer.helper){
				room.kickPlayer(byPlayer.id,"",true)
				unban = setTimeout(function(){room.clearBan(byPlayer.id)},3600000)
			}
		} else {
			unban = setTimeout(function(){room.clearBan(kickedPlayer.id)},3600000)
			if(!byPlayer.mod && !byPlayer.helper){
				room.kickPlayer(byPlayer.id)
			}
		}
	}
}


room.onPlayerTeamChange = function (changedPlayer, byPlayer) {
	if(players.filter(a => a.id == changedPlayer.id)[0].afk && changedPlayer.team != 0) {
		if(changedPlayer.id == byPlayer.id){
			players.find(a => a.id == changedPlayer.id).afk = false
			room.sendAnnouncement("⚡️ " + changedPlayer.name + " ficou ON", null, greencolor)
			embeds.push( {description: "⚡️ " + changedPlayer.name + " ficou ON", color: greencolor})
		}else{
			room.setPlayerTeam(changedPlayer.id,0)
			room.sendAnnouncement("💤 " + changedPlayer.name + " está AFK e não pode ser movido", null, greencolor)
			embeds.push( {description: "💤 " + changedPlayer.name + " está AFK e não pode ser movido", color: greencolor})
			specList = players.filter(a => a.team == 0)
			playerIdList = []
			for(var i = 0; i < specList.length ; i++) {
				playerIdList.push( specList[i].id )
			}
			room.reorderPlayers( playerIdList, true)
		}
	}
	
	switch (changedPlayer.team) {
		case 0:
			teamName = "Spectators"
			break;	
			
		case 1:
			teamName = "Red"
			break;
			
		case 2:
			teamName = "Blue"
			break;
			
		default:
			teamName = ""
	}	
	if( byPlayer != null){
		byInfo = " by " + byPlayer.id + " | " + byPlayer.name
	}else{
		byInfo = ""
	}
	embeds.push( {description: changedPlayer.id + " | " + changedPlayer.name + " was moved to " + teamName + byInfo, color: haxcolor})
	
	if( (players.filter(a => a.id == changedPlayer.id)[0].team != 0) && (game.started) && (players.filter(a => a.team == players.filter(a => a.id == changedPlayer.id)[0].team).length/players.filter(a => a.team != 0).length <= 0.5 ) ){
		room.pauseGame(true);
	}
	if(!players.filter(a => a.id == changedPlayer.id)[0].afk){
		players.find(a => a.id == changedPlayer.id).team = changedPlayer.team
		players.find(a => a.id == changedPlayer.id).pos = null
		movedPlayer = players.filter(a => a.id == changedPlayer.id)[0]
		players = players.filter(a => a.id != changedPlayer.id)
		players.push(movedPlayer)
		if( movedPlayer.mute > Date.now() && players.filter(a => a.team == changedPlayer.team).length == 1 && changedPlayer.team != 0 && !movedPlayer.mod && players.filter(a => a.team == 0 && a.afk == false).length >= 1){		
			room.sendAnnouncement("🔇 " + movedPlayer.name + " está mutado e não pode falar - Sugestão de pick: Random", null, greencolor)
			embeds.push( {description: "🔇 " + movedPlayer.name + " está mutado e não pode falar - Sugestão de pick: Random", color: greencolor})
		}
	}
}

room.onPlayerAdminChange = function (changedPlayer, byPlayer) {
	players.find(a => a.id == changedPlayer.id).admin = changedPlayer.admin
	if (byPlayer == null) {
		if(changedPlayer.admin){
			embeds.push( {description: changedPlayer.id + " | " + changedPlayer.name + " was given admin rights by BOT", color: haxcolor})
		}else{
			embeds.push( {description: changedPlayer.id + " | " + changedPlayer.name + "'s admin rights were taken away by BOT", color: haxcolor})
		}
		return
	}
	changedPlayer = players.filter(a => a.id == changedPlayer.id)[0]
	byPlayer = players.filter(a => a.id == byPlayer.id)[0]
	if(changedPlayer.admin){
		embeds.push( {description: changedPlayer.id + " | " + changedPlayer.name + " was given admin rights by " + byPlayer.id + " | " + byPlayer.name, color: haxcolor})
	}else{
		embeds.push( {description: changedPlayer.id + " | " + changedPlayer.name + "'s admin rights were taken away by " + byPlayer.id + " | " + byPlayer.name, color: haxcolor})
	}
	if (changedPlayer.mod || changedPlayer.helper) {
		room.setPlayerAdmin(changedPlayer.id, true)
		if (byPlayer.mod == false && byPlayer.helper == false && changedPlayer.afk == false) {
			room.setPlayerAdmin(byPlayer.id, false)
			embeds.push( {description: byPlayer.id + " | " + byPlayer.name + "'s admin rights were taken away by BOT", color: haxcolor})
		}
		players.find(a => a.id == changedPlayer.id).admin = true
	}
	updateAdmin();
}

room.onStadiumChange = function (newStadiumName, byPlayer) {
	if (byPlayer != null) {
		room.setCustomStadium(map);
		room.sendAnnouncement("O mapa não pode ser alterado", null, yellowcolor, "bold", 2)
		room.sendAnnouncement("Para fazer alteração digite !v2, !v3 ou !v4", null, yellowcolor, "bold", 0)
	}
}

room.onGameStart = function (byPlayer) {
	game.mode = null;
	game.score = false;
	game.service = false;
	game.started = true;
	game.paused = false;
	game.teamID = Math.floor(Math.random() * 2) + 1;
	game.teamID = 2;
	scorelimit = gameValues.scorelimit;
	game.lastKickID = 0;
	game.lastKickID2 = 0;
	game.inGameTime = null;
	game.redScore = 0;
	game.blueScore = 0;
	game.timeElapsed = 0;
	setService(game.teamID)
	room.pauseGame(true);
	room.pauseGame(false);
	if ((room.getScores().scoreLimit != 0) || (room.getScores().timeLimit != 0)) {
		room.stopGame()
		room.setScoreLimit(0);
		room.setTimeLimit(0);
		room.setTeamsLock(true);
		room.startGame()
		room.sendAnnouncement("Score limit e Time limit foram ajustados automaticamente", null, yellowcolor, "bold")
	} else {
		startRec()
		room.sendAnnouncement("🏐 PRIMEIRO A " + scorelimit + " PONTOS VENCE 🏐", null, yellowcolor, "normal", 1)		
		if(byPlayer == null){
			embeds.push( {description: "Game started by BOT", color: yellowcolor})
		}else{
			embeds.push( {description: "Game started by " + byPlayer.id + " | " + byPlayer.name, color: yellowcolor})
		}
		embeds.push( {description: "Partida iniciada: 🏐 PRIMEIRO A " + scorelimit + " PONTOS VENCE 🏐", color: yellowcolor})
	}
}


room.onGameStop = function (byPlayer) {
	game.started = false;
	game.paused = true;
	game.teamID = 0;
	game.lastKickID = 0;
	game.lastKickID2 = 0;
	game.ballSide = 0;
	game.mode = null;
	game.inGameTime = null;
	scorelimit = gameValues.scorelimit;
	game.score = false;
	game.service = false;
	room.setTeamsLock(true);
	sendRecDiscord()
	if(byPlayer == null){
		embeds.push( {description: "Game stopped by BOT", color: yellowcolor})
	}else{
		embeds.push( {description: "Game stopped by " + byPlayer.id + " | " + byPlayer.name, color: yellowcolor})
	}
}

room.onTeamGoal = function (team) {
	game.mode = "score";
	game.teamID = team;
	var scores = room.getScores();
	game.redScore = scores.red;
	game.blueScore = scores.blue;
	game.timeElapsed = room.getScores().time;
	var extraInfo = ""
	if (scoreByTime == true) {
		scoreByTime = false
		extraInfo = " - A bola tocou o chão 🕗"
	}
	if (scoreByBlock == true) {
		scoreByBlock = false
		var lastKickPlayer = players.filter(a => a.id == game.lastKickID2)[0]
		if (lastKickPlayer != undefined) {
			if (room.getPlayerDiscProperties(lastKickPlayer.id).x / game.ballSide < 0) {
				extraInfo = " - BLOQUEIO de " + lastKickPlayer.name + " 🛡️"
			}
		}else{
			extraInfo = " - Ponto de BLOQUEIO 🛡️"
		}
	}
	if (gameInfos.rallyTouchCount == 1) {
		var lastKickPlayer = players.filter(a => a.id == game.lastKickID)[0]
		if (lastKickPlayer != undefined) {
			if (room.getPlayerDiscProperties(lastKickPlayer.id).x / game.ballSide < 0) {
				extraInfo = " - BORE de " + lastKickPlayer.name + " 🏐"
			}
		}
	}
	if (gameInfos.rallyTouchCount == 2) {
		var lastKickPlayer = players.filter(a => a.id == game.lastKickID2)[0]
		if (lastKickPlayer != undefined) {
			if (room.getPlayerDiscProperties(lastKickPlayer.id).x / game.ballSide < 0) {
				extraInfo = " - BORE de " + lastKickPlayer.name + " 🏐"
			}
		}
	}

	if (scores.red >= scorelimit || scores.blue >= scorelimit) {
		totalTime = Math.floor(scores.time)
		minutes = Math.floor(totalTime / 60)
		seconds = totalTime - minutes * 60
		room.sendAnnouncement("🏆 FIM DE JOGO 🏆 - " + ("0" + minutes).slice(-2) + ":" + ("0" + seconds).slice(-2) + " min", null, yellowcolor)
		room.sendAnnouncement("🔴 Red " + scores.red + " x " + scores.blue + " Blue 🔵" + extraInfo, null, yellowcolor)
		embeds.push( {description: "🏆 FIM DE JOGO 🏆 - " + ("0" + minutes).slice(-2) + ":" + ("0" + seconds).slice(-2) + " min", color: yellowcolor})
		embeds.push( {description: "🔴 Red " + scores.red + " x " + scores.blue + " Blue 🔵" + extraInfo, color: yellowcolor})
		sendRecDiscord()
		setTimeout(function () { room.stopGame() }, 1800)
	} else {
		if ((scores.red == scores.blue) && (scores.red == scorelimit - 1)) {
			scorelimit += 1;
			room.sendAnnouncement("⚔️ EMPATE: VAI A " + scorelimit + " PONTOS ⚔️", null, yellowcolor)
			embeds.push( {description: "⚔️ EMPATE: VAI A " + scorelimit + " PONTOS ⚔️", color: yellowcolor})
		}
		if (scores.red == scorelimit - 1 || scores.blue == scorelimit - 1) {
			room.sendAnnouncement("⭐ SET POINT ⭐", null, yellowcolor)
			embeds.push( {description: "⭐ SET POINT ⭐", color: yellowcolor})
		}
		room.sendAnnouncement("🔴 Red " + scores.red + " x " + scores.blue + " Blue 🔵 - A" + scorelimit + extraInfo, null, yellowcolor)
		embeds.push( {description: "🔴 Red " + scores.red + " x " + scores.blue + " Blue 🔵 - A" + scorelimit + extraInfo, color: yellowcolor})

	}
	room.setDiscProperties(1, { x: 0, y: 0, xspeed: 0, yspeed: 0 })
	if (gameInfos.rallyStart + 20 < room.getScores().time) {
		var rallyTime = Math.floor(room.getScores().time - gameInfos.rallyStart).toFixed(0)
		room.sendAnnouncement("🔥 Rally longo: " + rallyTime + " s | 🏐 Toques: " + gameInfos.rallyTouchCount + " | 🛡️ Blocks: " + gameInfos.rallyBlockCount, null, yellowcolor)
		embeds.push( {description: "🔥 Rally longo: " + rallyTime + " s | 🏐 Toques: " + gameInfos.rallyTouchCount + " | 🛡️ Blocks: " + gameInfos.rallyBlockCount, color: yellowcolor})
	}
}


room.onGamePause = function (byPlayer) {
	game.paused = true
	if(byPlayer == null){
		embeds.push( {description: "Game paused by BOT", color: yellowcolor})
	}else{
		embeds.push( {description: "Game paused by " + byPlayer.id + " | " + byPlayer.name, color: yellowcolor})
	}
}

room.onGameUnpause = function (byPlayer) {
	game.paused = false
	if ((game.inGameTime != null) && (game.score == false)) {
		room.setDiscProperties(0, { xspeed: 0, yspeed: 0, invMass: gameValues.pauseMultiplicator, color: graycolor, cGroup: cf.c0 })
		setTimeout(function () { room.setDiscProperties(0, { color: ballcolor, cGroup: cf.c0 | cf.kick }) }, 5000)
		game.inGameTime = null;
		gameInfos.rallyStart = Number((room.getScores().time).toFixed(1))
		game.lastKickID2 = game.lastKickID;
		game.lastKickID = 0;
		game.touchCount = 2;
		if (Math.abs(room.getDiscProperties(0).x) > width) {
			room.setDiscProperties(0, { x: width * game.ballSide })
		}
		if (Math.abs(room.getDiscProperties(0).y) > height) {
			var ballHeight = Math.abs(room.getDiscProperties(0).y) / room.getDiscProperties(0).y
			room.setDiscProperties(0, { y: height * ballHeight })
		}
		if (game.service == true) {
			setService(game.teamID)
			room.sendAnnouncement("🏐 Saque resetado - Saque novamente", null, yellowcolor)
			embeds.push( {description: "🏐 Saque resetado - Saque novamente", color: yellowcolor})
		} else {
			room.sendAnnouncement("💨 Velocidade e 🕗 tempo de queda da bola resetados - 1 chute disponível (+20% forte)", null, yellowcolor)
			embeds.push( {description: "💨 Velocidade e 🕗 tempo de queda da bola resetados - 1 chute disponível (+20% forte)", color: yellowcolor})
		}
	}
}

room.onPositionsReset = function () {
	game.score = false;
	setService(game.teamID)
	setPlayerService()
}

room.onPlayerBallKick = function (player) {
	checkTouch(player)
}

room.onGameTick = function () {
	ballInfo = room.getDiscProperties(0);
	checkBallSide()
	isOut()
	isTime()
	maxSpeed()
}

room.onPlayerChat = function (player, message) {

	var player = players.filter(a => a.id == player.id)[0]

	if (message.charAt(0) == "!") {
		command(player, message)
		return false;
	}
	
	if (player.mute > Date.now() && player.mod == false){
		var muteTime = Math.ceil( (player.mute - Date.now())/1000/60 )
		room.sendAnnouncement("Voce está mutado na sala. " + muteTime + " min restantes", player.id, bluecolor)
		return false;
	}
	
	logRacism(player,message)
	
	if (message.charAt(0) == "#") {
		private(player, message)
		return false;
	}
	
	if (message.includes("@")) {
		mention(player, message)
		return false;
	}
	
	if ((message.charAt(0) == ";" || message.charAt(0) == ".") && player.team != 0) {
		teamchat(player,message)
		return false;
	}

	if (message.charAt(0) != "!") {
		chat(player, message)
		return false;
	}

}



//UNIFORME TIMES _________________________________________________________________________________________________________________________________________________

var uniAlemanha = {
	nome: "Uniforme Alemanha",
	angle: 0,
	textcolor: 0xFFFAFA,
	colors: [0x000000, 0xFF0000, 0xFFA500]
}
var uniBrasil = {
	nome: "Uniforme Brasil",
	angle: 360,
	textcolor: 0x008B00,
	colors: [0xEEC900, 0xEEC900]
}
var uniBrasil2 = {
	nome: "Uniforme Brasil 2",
	angle: 180,
	textcolor: 0xFFFFFF,
	colors: [0xCCCC33, 0x006600, 0xCCCC33]
}
var uniBrasil3 = {
	nome: "Uniforme Brasil 3",
	angle: 180,
	textcolor: 0xF7FF00,
	colors: [0x1D3DBF]
}
var uniFlamengo = {
	nome: "Uniforme Flamengo",
	angle: 90,
	textcolor: 0xFFFAFA,
	colors: [0xFF0000, 0x000000, 0xFF0000]
}
var uniFlamengo2 = {
	nome: "Uniforme Flamengo 2",
	angle: 360,
	textcolor: 0xC70000,
	colors: [0xFFFFFF]
}
var uniHolanda = {
	nome: "Uniforme Holanda",
	angle: 180,
	textcolor: 0x000000,
	colors: [0xFF7F00]
}
var uniHolanda2 = {
	nome: "Bandeira da Holanda",
	angle: 90,
	textcolor: 0x000000,
	colors: [0xFF0000, 0xFFFFFF, 0x0000CC]
}
var uniArgentina = {
	nome: "Uniforme Argentina",
	angle: 90,
	textcolor: 0xFCBF49,
	colors: [0x75AADB, 0xFFFFFF, 0x75AADB]
}
var uniCanada = {
	nome: "Bandeira do Canada",
	angle: 90,
	textcolor: 0x000000,
	colors: [0xFF0000, 0xFFFFFF, 0xFF0000]
}

var uniCorinthians1 = {
	nome: "Uniforme do Corinthians",
	angle: 90,
	textcolor: 0xFFBE4F,
	colors: [0x000000, 0xFFFFFF, 0x000000]
}

var uniCorinthians2 = {
	nome: "Uniforme do Corinthians 2",
	angle: 90,
	textcolor: 0xFFBE4F,
	colors: [0xFFFFFF, 0x000000, 0xFFFFFF]
}

var uniBarcelona = {
	nome: "Uniforme do Barcelona",
	angle: 360,
	textcolor: 0xFFD700,
	colors: [0x00008B, 0x8B0000, 0x00008B]
}

var uniBarcelona2 = {
	nome: "Uniforme do Barcelona ",
	angle: 60,
	textcolor: 0x6161FF,
	colors: [0xFFBE4F, 0xFFBE4F, 0xFFBE4F]
}

var uniBarcelona3 = {
	nome: "Uniforme do Barcelona 3",
	angle: 0,
	textcolor: 0xFFC44F,
	colors: [0x050047, 0xB30000, 0x050047]
}

var uniBarcelonaOLD = {
	nome: "Uniforme do Barcelona old",
	angle: 0,
	textcolor: 0xDEB405,
	colors: [0xA2214B, 0x00529F]
}

var uniChelsea = {
	nome: "Uniforme do Chelsea",
	angle: 90,
	textcolor: 0xFFFFFF,
	colors: [0x0000CD, 0x00008B, 0x0000CD]
}

var uniVasco = {
	nome: "Uniforme do Vasco",
	angle: 135,
	textcolor: 0xFF0000,
	colors: [0xFFFFFF, 0x000000, 0xFFFFFF]
}

var uniVasco2 = {
	nome: "Uniforme do Vasco 2",
	angle: 135,
	textcolor: 0xFF0000,
	colors: [0x000000, 0xFFFFFF, 0x000000]
}

var uniMilan = {
	nome: "Uniforme do Milan",
	angle: 180,
	textcolor: 0xFFFFFF,
	colors: [0x000000, 0xFF0000, 0x000000]
}

var uniColumbusCrew = {
	nome: "Uniforme do Columbuscrew",
	angle: 90,
	textcolor: 0xDEDE18,
	colors: [0x000000, 0x000000]
}

var uniRealMadrid = {
	nome: "Uniforme do Real Madrid 1",
	angle: 132,
	textcolor: 0xFFCD45,
	colors: [0xFFFFFF, 0x004077, 0xFFFFFF]
}

var uniRealMadrid2 = {
	nome: "Uniforme do Real Madrid 2",
	angle: 240,
	textcolor: 0x1E153B,
	colors: [0x9B61FF, 0x8553DB, 0x7147BA]
}

var uniRealMadrid2019 = {
	nome: "Uniforme do Real Madrid 2019-2020",
	angle: 0,
	textcolor: 0xDAA520,
	colors: [0xFFFAFA, 0xFFFAFA, 0xFFFAFA]
}

var uniRealMadridOld = {
	nome: "Uniforme do Real Madrid OLD",
	angle: 90,
	textcolor: 0x080804,
	colors: [0xEDEAE4]
}

var uniRiverPlate = {
	nome: "Uniforme do RiverPlate",
	angle: 45,
	textcolor: 0x000000,
	colors: [0xFFFAFA, 0xFF0000, 0xFFFAFA]
}

var uniReggae = {
	nome: "Uniforme do Reggae",
	angle: 90,
	textcolor: 0x000000,
	colors: [0xFF0000, 0xFFFF00, 0x006400]
}

var uniAtleticoMG = {
	nome: "Uniforme do Atletico MG",
	angle: 0,
	textcolor: 0xDAA520,
	colors: [0x000000, 0xFFFFFF, 0x000000]
}

var uniBorussia = {
	nome: "Uniforme do Borussia",
	angle: 90,
	textcolor: 0x000000,
	colors: [0xEEEE00, 0xFFFF00, 0xFFFF00]
}

var uniBayernmunchen = {
	nome: "Uniforme do Bayern Munchen",
	angle: 30,
	textcolor: 0xFAF31E,
	colors: [0xFF0000, 0xF20000, 0xE00000]
}

var uniPSG = {
	nome: "Uniforme do PSG",
	angle: 180,
	textcolor: 0xFFFFFF,
	colors: [0x000080, 0xB22222, 0x000080]
}

var uniPSG2 = {
	nome: "Uniforme do PSG 2",
	angle: 180,
	textcolor: 0x000000,
	colors: [0xD4D5FF, 0x545454, 0xD4D5FF]
}

var uniPSG3 = {
	nome: "Uniforme do PSG 3",
	angle: 180,
	textcolor: 0xFF0000,
	colors: [0xFFFFFF, 0x0F2FFF, 0xFFFFFF]
}

var uniPSGRosa = {
	nome: "Uniforme do PSG ROSA",
	angle: 240,
	textcolor: 0x000000,
	colors: [0x9D1CFF, 0xC72BFF, 0xF133FF]
}

var uniPSG4 = {
	nome: "Uniforme do PSG 4",
	angle: 140,
	textcolor: 0x000000,
	colors: [0xEDBAFF, 0xFFFFFF, 0xFFFFFF]
}

var uniPSGOld = {
	nome: "Uniforme do PSG old",
	angle: 180,
	textcolor: 0xDADADA,
	colors: [0x0008FF, 0xFF0000, 0x0022FF]
}

var uniRoma = {
	nome: "Uniforme da Roma",
	angle: 110,
	textcolor: 0xB56E1D,
	colors: [0x590000, 0x4A0000, 0x2E0000]
}

var uniRoma2 = {
	nome: "Uniforme da Roma 2",
	angle: 90,
	textcolor: 0xDAA520,
	colors: [0x420C0C, 0xFFFFFF, 0xFFFFFF]
}

var uniNewcastle = {
	nome: "Uniforme do Newcastle",
	angle: 180,
	textcolor: 0x806113,
	colors: [0xFFFFFF, 0x1C1C1C, 0xFFFFFF]
}

var uniBotafogo = {
	nome: "Uniforme do Botafofo",
	angle: 225,
	textcolor: 0xDAA520,
	colors: [0x000000, 0x1C1C1C, 0x000000]
}

var uniBocaJuniors = {
	nome: "Uniforme do Boca Juniors",
	angle: 90,
	textcolor: 0xFFFAFA,
	colors: [0x0000FF, 0xFFFF00, 0x0000FF]
}

var uniBocaJuniors2 = {
	nome: "Uniforme do Boca Juniors 2",
	angle: 90,
	textcolor: 0x0000FF,
	colors: [0xFFFFFF, 0xFFFF00, 0xFFFFFF]
}

var uniNOB = {
	nome: "Uniforme do NOB",
	angle: 0,
	textcolor: 0xFFFFFF,
	colors: [0x000000, 0xFF0000]
}

var uniPalmeiras = {
	nome: "Uniforme do Palmeiras",
	angle: 90,
	textcolor: 0xB8860B,
	colors: [0x006400, 0xFFFAFA, 0x006400]
}

var uniGoias = {
	nome: "Uniforme do Goias",
	angle: 180,
	textcolor: 0xFFFFFF,
	colors: [0x248F14, 0x04750B]
}

var uniGoias2 = {
	nome: "Uniforme do Goias 2",
	angle: 180,
	textcolor: 0x0AF20A,
	colors: [0x0F3B08]
}

var uniAtleticoGO = {
	nome: "Uniforme do Atletico-Goianiense",
	angle: 135,
	textcolor: 0xFFFFFF,
	colors: [0xFF0000, 0x000000, 0xFF0000]
}

var uniAtleticoGO2 = {
	nome: "Uniforme do Atletico-Goianiense 2",
	angle: 135,
	textcolor: 0xFFFFFF,
	colors: [0x000000, 0xFF0000, 0x000000]
}

var uniVilaNova = {
	nome: "Uniforme do Vila Nova",
	angle: 56,
	textcolor: 0xFFFFFF,
	colors: [0xE8E8E8, 0xFF0000, 0xFF0000]
}

var uniVilaNova2 = {
	nome: "Uniforme do Vila Nova 2",
	angle: 56,
	textcolor: 0xE80000,
	colors: [0xFFFFFF, 0xFFD5CC]
}

var uniPortuguesa = {
	nome: "Uniforme da Portuguesa",
	angle: 90,
	textcolor: 0xFFFFFF,
	colors: [0xFF0000, 0x008000, 0xFF0000]
}

var uniPortugal = {
	nome: "Uniforme de Portugal",
	angle: 300,
	textcolor: 0xFFD700,
	colors: [0x006400, 0x8B0000, 0x8B0000]
}

var uniPortugal2 = {
	nome: "Uniforme de Portugal 2",
	angle: 300,
	textcolor: 0xFFD700,
	colors: [0x25701F, 0x990000, 0xFFFFFF]
}

var uniJuventus = {
	nome: "Uniforme da Juventus",
	angle: 180,
	textcolor: 0xDAA520,
	colors: [0x000000, 0xFFFFFF, 0x000000]
}

var uniJuventus2 = {
	nome: "Uniforme da Juventus 2",
	angle: 180,
	textcolor: 0xFFFFFF,
	colors: [0x292929, 0x000000, 0x292929]
}

var uniMonaco = {
	nome: "Uniforme do Monaco",
	angle: 130,
	textcolor: 0x000000,
	colors: [0xFF0000, 0xFFFFFF, 0xFFFFFF]
}

var uniInternazionaleOLD = {
	nome: "Uniforme da Internazionale OLD",
	angle: 0,
	textcolor: 0xFFFFFF,
	colors: [0x000000, 0x4169E1, 0x000000]
}

var uniInternazionale = {
	nome: "Uniforme da Internazionale",
	angle: 0,
	textcolor: 0xC97D1A,
	colors: [0x001AFF, 0x2457FF, 0x0022FF]
}

var uniInternazionale2 = {
	nome: "Uniforme da Internazionale 2",
	angle: 235,
	textcolor: 0x424FF,
	colors: [0x000000, 0x0000FF, 0xF5F5FF]
}

var uniFortalezaRetro = {
	nome: "Uniforme do Fortaleza Retro",
	angle: 250,
	textcolor: 0x424FFF,
	colors: [0xFF5C5C, 0xFFFFFF, 0x99E4FF]
}

var uniFortaleza = {
	nome: "Uniforme do Fortaleza",
	angle: 0,
	textcolor: 0xB2B5B0,
	colors: [0x0022FF, 0xFFFFFF, 0xFF0000]
}

var uniEspanha = {
	nome: "Uniforme da Espanha",
	angle: 90,
	textcolor: 0x000000,
	colors: [0xFF0000, 0xEEC900, 0xFF0000]
}

var uniFluminense = {
	nome: "Uniforme do Fluminense",
	angle: 20,
	textcolor: 0xB8860B,
	colors: [0x215E21, 0xFFFAFA, 0xA62A2A]
}

var uniSaoPaulo = {
	nome: "Uniforme do São Paulo",
	angle: 0,
	textcolor: 0x000000,
	colors: [0xFF0000, 0xFFFFFF, 0x000000]
}

var uniPaysandu = {
	nome: "Uniforme do Paysandu",
	angle: 90,
	textcolor: 0x7AF2FF,
	colors: [0x006FFF, 0x2E9DFF, 0x70B3FF]
}

var uniRemo = {
	nome: "Uniforme do Remo",
	angle: 0,
	textcolor: 0xFBFFF8,
	colors: [0x000766]
}

var uniBahia = {
	nome: "Uniforme do Bahia",
	angle: 120,
	textcolor: 0xE8E238,
	colors: [0x4336FF, 0xF5FDFF, 0xFF2121]
}

var uniBahia2012 = {
	nome: "Uniforme do Bahia 2012",
	angle: 61,
	textcolor: 0xFEFCFF,
	colors: [0x5420E6, 0x2E50FF, 0xFF1F0F]
}

var univitoria = {
	nome: "Uniforme do Vitoria",
	angle: 90,
	textcolor: 0xFFFFFF,
	colors: [0xFF1D0D, 0x000000]
}

var uniBayernokt = {
	nome: "Uniforme do bayernokt",
	angle: 0,
	textcolor: 0xC48423,
	colors: [0x610000, 0x9C0000, 0x61FFFF]
}


var uniDelValle = {
	nome: "Uniforme do delvalle",
	angle: 180,
	textcolor: 0x000000,
	colors: [0xFFC4F7, 0xFFB0F7, 0xFC9EFF]
}


var uniGalatasaray = {
	nome: "Uniforme do galatasaray",
	angle: 0,
	textcolor: 0x000000,
	colors: [0xFF7700, 0x730000]
}


var uniFenerbahce = {
	nome: "Uniforme do fenerbahce",
	angle: 0,
	textcolor: 0xFFFFFF,
	colors: [0xFFDD00, 0x000F94, 0xFFDD00]
}


var uniBesiktas = {
	nome: "Uniforme do besiktas",
	angle: 0,
	textcolor: 0xFF0000,
	colors: [0x000000, 0xFFFFFF, 0x000000]
}


var uniTrabzonspor = {
	nome: "Uniforme do trabzonspor",
	angle: 0,
	textcolor: 0xFFFFFF,
	colors: [0x850000, 0x00C2C2]
}


var uniLakers = {
	nome: "Uniforme do lakers",
	angle: 0,
	textcolor: 0x9F21FF,
	colors: [0xFFEE00]
}


var uniLAgalaxy = {
	nome: "Uniforme do lagalaxy",
	angle: 45,
	textcolor: 0x0022FF,
	colors: [0xFFFFFF, 0xFFFF00, 0xFFFFFF]
}


var uniBostonceltics = {
	nome: "Uniforme do bostonceltics",
	angle: 0,
	textcolor: 0x000000,
	colors: [0x174F0C]
}


var uniAmericamg = {
	nome: "Uniforme do america-mg",
	angle: 0,
	textcolor: 0xC2B500,
	colors: [0x119908, 0x000000, 0x119908]
}


var uniCorinthianscasuals = {
	nome: "Uniforme do corinthianscasuals",
	angle: 0,
	textcolor: 0xFFFFFF,
	colors: [0x190808, 0x36C2C7, 0x190808]
}


var uniFrança1 = {
	nome: "Uniforme da frança1",
	angle: 0,
	textcolor: 0xBDA117,
	colors: [0x00008F]
}


var uniFrança2 = {
	nome: "Uniforme da frança2",
	angle: 270,
	textcolor: 0xBDA117,
	colors: [0xFFFFFF, 0xFFFFFF, 0x0000FF]
}


var uniFlamengo3 = {
	nome: "Uniforme do flamengo3",
	angle: 0,
	textcolor: 0xD9B91A,
	colors: [0x949494]
}


var uniChina = {
	nome: "Uniforme da china",
	angle: 0,
	textcolor: 0xFFD91F,
	colors: [0xFF0000]
}

var uniInternacional = {
	nome: "Uniforme do internacional",
	angle: 0,
	textcolor: 0xFFFFFF,
	colors: [0xFF0000]
}


var uniInternacional2 = {
	nome: "Uniforme do internacional2",
	angle: 90,
	textcolor: 0xFF1C1C,
	colors: [0xFF1900, 0xFFFFFF, 0xF5FAFF]
}


var uniInternacional3 = {
	nome: "Uniforme do internacional3",
	angle: 90,
	textcolor: 0x7D0000,
	colors: [0xFF4D00, 0xFF0000, 0xFF4D00]
}


var uniIugoslavia = {
	nome: "Uniforme da iugoslavia",
	angle: 270,
	textcolor: 0x000000,
	colors: [0xFF0000, 0xFFFFFF, 0x0000FF]
}

var uniCorinthiansroxo = {
	nome: "Uniforme do corinthiansroxo",
	angle: 0,
	textcolor: 0xD9B91A,
	colors: [0x380966]
}


var uniCoritiba = {
	nome: "Uniforme do coritiba",
	angle: 270,
	textcolor: 0x000000,
	colors: [0xFFFFFF, 0x116300, 0xF5FAFF]
}


var uniBostonceltics2 = {
	nome: "Uniforme do bostonceltics2",
	angle: 260,
	textcolor: 0x000000,
	colors: [0x000000, 0x116300, 0xF5FAFF]
}


var uniCocacola = {
	nome: "Uniforme da cocacola",
	angle: 0,
	textcolor: 0x400000,
	colors: [0xFF0D0D]
}


var uniPepsi = {
	nome: "Uniforme da pepsi",
	angle: 240,
	textcolor: 0x635600,
	colors: [0x0800FF, 0xFFFFFF, 0xFF0000]
}


var uniBulgaria = {
	nome: "Uniforme da bulgaria",
	angle: 270,
	textcolor: 0xFF1C1C,
	colors: [0xFF0D0D, 0x116300, 0xF5FAFF]
}


var uniIndonesia = {
	nome: "Uniforme da indonesia",
	angle: 90,
	textcolor: 0x000000,
	colors: [0xFF0000, 0xFFFFFF]
}


var uniPolonia = {
	nome: "Uniforme da polonia",
	angle: 270,
	textcolor: 0x000000,
	colors: [0xFF0000, 0xFFFFFF]
}


var uniGaucho = {
	nome: "Uniforme do gaucho",
	angle: 90,
	textcolor: 0xFDF5FF,
	colors: [0x1AFF00, 0xFF0000, 0xFFF700]
}


var uniHungria = {
	nome: "Uniforme da hungria",
	angle: 270,
	textcolor: 0x000000,
	colors: [0x047000, 0xFFFFFF, 0xD40000]
}


var uniItalia = {
	nome: "Uniforme da italia",
	angle: 0,
	textcolor: 0x0011FF,
	colors: [0x047000, 0xFFFFFF, 0xD40000]
}


var uniIra = {
	nome: "Uniforme do ira",
	angle: 90,
	textcolor: 0xFF0000,
	colors: [0x047000, 0xFFFFFF, 0xD40000]
}


var uniAlemanha1914 = {
	nome: "Uniforme da alemanha1914",
	angle: 90,
	textcolor: 0xFF0000,
	colors: [0x000000, 0xFFFFFF, 0xD40000]
}


var uniIraque = {
	nome: "Uniforme do iraque",
	angle: 270,
	textcolor: 0x1F8500,
	colors: [0x000000, 0xFFFFFF, 0xD40000]
}


var uniArmenia = {
	nome: "Uniforme da armenia",
	angle: 90,
	textcolor: 0xFCFCFC,
	colors: [0xFF0000, 0x002AFF, 0xD47F00]
}


var uniAzerbaijao = {
	nome: "Uniforme do azerbaijao",
	angle: 270,
	textcolor: 0xFCFCFC,
	colors: [0x1D9400, 0xFF0000, 0x0000FF]
}


var uniEgito = {
	nome: "Uniforme do egito",
	angle: 270,
	textcolor: 0xFFFF00,
	colors: [0x000000, 0xFFFFFF, 0xD40000]
}


var uniAfeganistao = {
	nome: "Uniforme do afeganistao",
	angle: 180,
	textcolor: 0xFFFFFF,
	colors: [0x1D9400, 0xFF0000, 0x000000]
}


var uniNicaragua = {
	nome: "Uniforme da Nicaragua",
	angle: 90,
	textcolor: 0x0008FF,
	colors: [0x000CB0, 0xFFFFFF, 0x000CB0]
}


var uniBraga = {
	nome: "Uniforme do braga",
	angle: 180,
	textcolor: 0x000000,
	colors: [0xFFFFFF, 0xFF0000]
}


var uniInglaterra1 = {
	nome: "Uniforme da inglaterra1",
	angle: 90,
	textcolor: 0x0000FF,
	colors: [0xFFFFFF, 0xFFFFFF]
}


var uniInglaterra2 = {
	nome: "Uniforme da inglaterra2",
	angle: 90,
	textcolor: 0xFF0000,
	colors: [0x000985, 0x0600BF, 0x0808D4]
}


var uniDinamarcaprotest1 = {
	nome: "Uniforme da dinamarca1",
	angle: 90,
	textcolor: 0xD60000,
	colors: [0xFF0000]
}


var uniDinamarcaprotest2 = {
	nome: "Uniforme da dinamarca2",
	angle: 90,
	textcolor: 0xE3E3E3,
	colors: [0xFFFFFF]
}


var uniDinamarcaprotest3 = {
	nome: "Uniforme da dinamarca3",
	angle: 90,
	textcolor: 0x191919,
	colors: [0x000000]
}


var uniTorontoraptor1 = {
	nome: "Uniforme do torontoraptors1",
	angle: 90,
	textcolor: 0xA30000,
	colors: [0x000000, 0x303030, 0x000000]
}


var uniTorontoraptor2 = {
	nome: "Uniforme do torontoraptors2",
	angle: 90,
	textcolor: 0xD10000,
	colors: [0xFF0000, 0x0A0000, 0xFF0000]
}


var uniTorontoraptor3 = {
	nome: "Uniforme do torontoraptors3",
	angle: 90,
	textcolor: 0xA30000,
	colors: [0xFFFFFF, 0xFF0000, 0xFFFFFF]
}


var uniTottenham1 = {
	nome: "Uniforme do tottenham1",
	angle: 90,
	textcolor: 0x070045,
	colors: [0x070045, 0xFFFFFF, 0xFFFFFF]
}


var uniTottenham2 = {
	nome: "Uniforme do tottenham2",
	angle: 90,
	textcolor: 0xFFFFFF,
	colors: [0x102D4F, 0x2D705A, 0x2D705A]
}


var uniTottenham3 = {
	nome: "Uniforme do tottenham3",
	angle: 90,
	textcolor: 0xFFFFFF,
	colors: [0xD1FF52, 0x283270, 0x283270]
}


var uniAthletico = {
	nome: "Uniforme do athletico",
	angle: 123,
	textcolor: 0xFFFFFF,
	colors: [0xC70000, 0x450000, 0x000000]
}


var uniGrizzles = {
	nome: "Uniforme do grizzles",
	angle: 270,
	textcolor: 0xD6C033,
	colors: [0x0A0A0A, 0x000000, 0x026666]
}


var uniMiamiheatfuture = {
	nome: "Uniforme do heat",
	angle: 180,
	textcolor: 0x050501,
	colors: [0x2587F7, 0x7863FF, 0xF019FF]
}

var Uniformes = {
	'alemanha': uniAlemanha,
	'brasil': uniBrasil,
	'brasil 2': uniBrasil2,
	'brasil 3': uniBrasil3,
	'flamengo': uniFlamengo,
	'flamengo 2': uniFlamengo2,
	'holanda': uniHolanda,
	'holanda 2': uniHolanda2,
	'argentina': uniArgentina,
	'canada': uniCanada,
	'corinthians 1': uniCorinthians1,
	'corinthians 2': uniCorinthians2,
	'barcelona': uniBarcelona,
	'barcelona 2': uniBarcelona2,
	'barcelona 3': uniBarcelona3,
	'barcelona old': uniBarcelonaOLD,
	'chelsea': uniChelsea,
	'vasco': uniVasco,
	'vasco 2': uniVasco2,
	'milan': uniMilan,
	'columbus crew': uniColumbusCrew,
	'real madrid': uniRealMadrid,
	'real madrid 2': uniRealMadrid2,
	'real madrid 2019': uniRealMadrid2019,
	'real madrid old': uniRealMadridOld,
	'river plate': uniRiverPlate,
	'reggae': uniReggae,
	'atletico-MG': uniAtleticoMG,
	'borussia': uniBorussia,
	'bayern de munique': uniBayernmunchen,
	'psg': uniPSG,
	'psg 2': uniPSG2,
	'psg 3': uniPSG3,
	'psg rosa': uniPSGRosa,
	'psg 4': uniPSG4,
	'psg old': uniPSGOld,
	'roma': uniRoma,
	'roma 2': uniRoma2,
	'new caslte': uniNewcastle,
	'botafogo': uniBotafogo,
	'boca juniors': uniBocaJuniors,
	'boca juniors 2': uniBocaJuniors2,
	'nob': uniNOB,
	'palmeiras': uniPalmeiras,
	'goias': uniGoias,
	'goias 2': uniGoias2,
	'atletico go': uniAtleticoGO,
	'atletico go 2': uniAtleticoGO2,
	'vila nova': uniVilaNova,
	'vila nova 2': uniVilaNova2,
	'portuguesa': uniPortuguesa,
	'portugal': uniPortugal,
	'portugal 2': uniPortugal2,
	'juventus': uniJuventus,
	'juventus 2': uniJuventus2,
	'monaco': uniMonaco,
	'internazionale': uniInternazionale,
	'internazionale old': uniInternazionaleOLD,
	'internazionale 2': uniInternazionale2,
	'fortaleza retro': uniFortalezaRetro,
	'fortaleza': uniFortaleza,
	'espanha': uniEspanha,
	'fluminense': uniFluminense,
	'são paulo': uniSaoPaulo,
	'paysandu': uniPaysandu,
	'remo': uniRemo,
	'bahia': uniBahia,
	'bahia 2012': uniBahia2012,
	'vitoria': univitoria,
	'bayernokt': uniBayernokt,
	'delvalle': uniDelValle,
	'galatasaray': uniGalatasaray,
	'fenerbahce': uniFenerbahce,
	'besiktas': uniBesiktas,
	'trabzonspor': uniTrabzonspor,
	'lakers': uniLakers,
	'lagalaxy': uniLAgalaxy,
	'boston celtics': uniBostonceltics,
	'boston celtics 2': uniBostonceltics2,
	'america-mg': uniAmericamg,
	'corinthians casuals': uniCorinthianscasuals,
	'corinthians roxo': uniCorinthiansroxo,
	'frança': uniFrança1,
	'frança 2': uniFrança2,
	'flamengo 3': uniFlamengo3,
	'china': uniChina,
	'internacional': uniInternacional,
	'internacional 2': uniInternacional2,
	'internacional 3': uniInternacional3,
	'iugoslavia': uniIugoslavia,
	'coritiba': uniCoritiba,
	'cocacola': uniCocacola,
	'pepsi': uniPepsi,
	'bulgaria': uniBulgaria,
	'indonesia': uniIndonesia,
	'polonia': uniPolonia,
	'gaucho': uniGaucho,
	'hungria': uniHungria,
	'italia': uniItalia,
	'ira': uniIra,
	'alemanha 1914': uniAlemanha1914,
	'iraque': uniIraque,
	'armenia': uniArmenia,
	'azerbaijao': uniAzerbaijao,
	'egito': uniEgito,
	'afeganistao': uniAfeganistao,
	'nicaragua': uniNicaragua,
	'braga': uniBraga,
	'inglaterra': uniInglaterra1,
	'inglaterra 2': uniInglaterra2,
	'dinamarca protest': uniDinamarcaprotest1,
	'dinamarca protest 2': uniDinamarcaprotest2,
	'dinamarca protest 3 ': uniDinamarcaprotest3,
	'toronto raptors': uniTorontoraptor1,
	'toronto raptors 2': uniTorontoraptor2,
	'toronto raptors  3': uniTorontoraptor3,
	'tottenham': uniTottenham1,
	'tottenham 2': uniTottenham2,
	'tottenham 3': uniTottenham3,
	'athletico': uniAthletico,
	'grizzles': uniGrizzles,
	'miami heat future': uniMiamiheatfuture
}

// DATABASE _________________________________________________________________________________________________________________________________________________


// AXIOS
//document.head.appendChild(Object.assign(
//	document.createElement('script'),
//	{ src: 'https://unpkg.com/axios/dist/axios.min.js' }
//));

//jQuery
//document.head.appendChild(Object.assign(
//	document.createElement('script'),
//	{ src: 'https://unpkg.com/jquery' }
//));

//Firebase APP
//document.head.appendChild(Object.assign(
//	document.createElement('script'),
//	{ src: 'https://www.gstatic.com/firebasejs/8.4.1/firebase-app.js' }
//));

//Firebase Database
//document.head.appendChild(Object.assign(
//	document.createElement('script'),
//	{ src: 'https://www.gstatic.com/firebasejs/8.4.1/firebase-database.js' }
//));

// Mongoose
//document.head.appendChild(Object.assign(
//	document.createElement('script'),
//	{ src: 'https://unpkg.com/mongoose' }
//));

// EXPRESS
//document.head.appendChild(Object.assign(
//	document.createElement('script'),
//	{ src: 'https://unpkg.com/express' }
//));

// FASTIFY
//document.head.appendChild(Object.assign(
//	document.createElement('script'),
//	{ src: 'https://unpkg.com/express@4.9.8/index.js' }
//));

// PouchDB
//document.head.appendChild(Object.assign(
//	document.createElement('script'),
//	{ src: '//cdn.jsdelivr.net/npm/pouchdb@7.3.0/dist/pouchdb.min.js' }
//));



//mongoDB = "mongodb+srv://acev3:6Sd9gwXuUzleFu1b@ace.gtiip3b.mongodb.net/?retryWrites=true&w=majority"



var DBurl = "https://sheetdb.io/api/v1/3td5ydb6sm9v2"
var DBusername = "mrdfv4e6"
var DBpassword = "wrtye49hlqhm89x21vad"


DBPostData = {}
DBPostResult = function () { }
function DBPost() {
	axios.post(DBurl, {
		"data": postData
	}, {
		"auth": {
			"username": DBusername,
			"password": DBpassword
		}
	}
	).then(response => {
		DBPostData = {}
		DBPostResult()
	})
}

//	function DBGet(){
//	  axios.get(DBurl, {
//		  "auth": {
//			"username": DBusername,
//			"password": DBpassword
//		  }
//	  })
//	   .then( response => {
//			console.log(response.data);
//			result = response.data
//			fullResult = response
//		});
//	}

function DBGetResult(result) { }
function DBGet(column, value) {
	axios.get(DBurl + `/search?` + column + `=${value}`, {
		"auth": {
			"username": DBusername,
			"password": DBpassword
		}
	})
		.then(response => {
			DBGetResult(response.data)
		});
}

function DBChange(nome, valor1) {
	axios.patch(DBurl + `/nome/${nome}`, {
		"data": { "valor1": valor1 }
	}, {
		"auth": {
			"username": DBusername,
			"password": DBpassword
		}
	}).then(response => {
		console.log(response.data);
	})
}


// CLEAR _________________________________________________________________________________________________________________________________________________

console.clear()