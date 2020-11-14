'use strict'

var scene = new THREE.Scene();
var renderer, camera, width, height, iWidth, iHeight, ratio;
var minZoomFactor = 0.1;
var zoomFactor = 200;
var maxZoomFactor = 200000;
var eye = new THREE.Vector3(0, 0, 0);
var spaces = {};
var spacePrefix = "@_";
var accSuffix = "-acc";
var teamSuffix = "-team";
var planMinX = 1000000;
var planMaxX = -1000000;
var planMinY = 1000000;
var planMaxY = -1000000;

function readDXF(fileText) {
	var parser = new DxfParser();
	try {
    	var dxf = parser.parseSync(fileText);
		var material = new THREE.LineBasicMaterial({color: 0x000000});
		var seatMat = new THREE.MeshBasicMaterial( { color: 0x00FF00 } )
		
		for(let entity of dxf.entities) {
			if(entity.type == "INSERT") {
				let blockName = entity.name;
				let spaceName;
				if(blockName.startsWith(spacePrefix) && !blockName.endsWith(accSuffix) && !blockName.endsWith(teamSuffix)) {
					spaceName = blockName.substring(spacePrefix.length);
					if(!spaces[spaceName]) spaces[spaceName] = {};
					spaces[spaceName].position = entity.position;
				}
			}
		}
		
		for(let blockName of Object.keys(dxf.blocks)) {
			if(blockName.startsWith(spacePrefix)) {
				let spaceName;
				var block = dxf.blocks[blockName];
				if(blockName.endsWith(accSuffix)) {
					spaceName = blockName.substring(spacePrefix.length, blockName.length - accSuffix.length);
					if(!spaces[spaceName]) spaces[spaceName] = {};
					spaces[spaceName].acc = block.entities;
					
					for(let entity of block.entities) {
						if(entity.type == "LWPOLYLINE" || entity.type == "POLYLINE") {
							var pg = new THREE.Geometry();
							for(let vertex of entity.vertices) {
								pg.vertices.push(new THREE.Vector3(vertex.x, vertex.y, 0));
							}
							if(entity.shape) {
								pg.vertices.push(new THREE.Vector3(entity.vertices[0].x, entity.vertices[0].y, 0));
							}
							let poly = new THREE.Line(pg, material);
							scene.add(poly);
						}
					}
					
				} else if(blockName.endsWith(teamSuffix)) {
					spaceName = blockName.substring(spacePrefix.length, blockName.length - teamSuffix.length);
					if(!spaces[spaceName]) spaces[spaceName] = {};
					spaces[spaceName].team = block.entities;
				} else {
					spaceName = blockName.substring(spacePrefix.length);
					if(!spaces[spaceName]) spaces[spaceName] = {};
					let currSpace = spaces[spaceName];
					currSpace.geom = block.entities;
					currSpace.lineStrings = [];
					currSpace.predefEntities = [];
					
					
					let lnGeometry = new THREE.Geometry();
					
					let offsetX = 0;
					let offsetY = 0;
					if(spaces[spaceName].position) {
						offsetX = currSpace.position.x;
						offsetY = currSpace.position.y;
					}
					
					for(let entity of block.entities) {
						if(entity.layer.startsWith("@_plan")) {
							if(entity.type == "LINE") {
								currSpace.lineStrings.push([[offsetX + entity.vertices[0].x, offsetY + entity.vertices[0].y], [offsetX + entity.vertices[1].x, offsetY + entity.vertices[1].y]]);
								lnGeometry.vertices.push(new THREE.Vector3(offsetX + entity.vertices[0].x, offsetY + entity.vertices[0].y, 0));
								lnGeometry.vertices.push(new THREE.Vector3(offsetX + entity.vertices[1].x, offsetY + entity.vertices[1].y, 0));								
							} else if(entity.type == "LWPOLYLINE" || entity.type == "POLYLINE") {
								let pg = new THREE.Geometry();
								let verts = [];
								for(let vertex of entity.vertices) {
									pg.vertices.push(new THREE.Vector3(offsetX + vertex.x, offsetY + vertex.y, 0));
									verts.push([offsetX + vertex.x, offsetY + vertex.y]);
								}
								if(entity.shape) {
									pg.vertices.push(new THREE.Vector3(offsetX + entity.vertices[0].x, offsetY + entity.vertices[0].y, 0));
									verts.push([offsetX + entity.vertices[0].x, offsetY + entity.vertices[0].y]);
								}
								currSpace.lineStrings.push(verts);
								let poly = new THREE.Line(pg, material);
								var bbox = new THREE.Box3().setFromObject(poly);
								
								planMinX = Math.min(planMinX, bbox.min.x);
								planMinY = Math.min(planMinY, bbox.min.y);
								planMaxX = Math.max(planMaxX, bbox.max.x);
								planMaxY = Math.max(planMaxY, bbox.max.y);
								
								scene.add(poly);
							} else if(entity.type == "CIRCLE" && entity.position) {
								let cg = new THREE.CircleGeometry(entity.radius, 32);
								cg.translate(offsetX + entity.position.x, offsetY + entity.position.y, entity.position.z );
								let circle = new THREE.Line(cg, material);
								scene.add(circle);
							}
						} else if(entity.layer.startsWith("@_seatID")) {
							if(entity.type == "TEXT" || entity.type == "MTEXT") {
								let text = Number(entity.text);
								if(text) {
									currSpace.predefEntities.push({
										id: text,
										type: 'seat',
										position: {
											x: offsetX + entity.position.x,
											y: offsetY + entity.position.y
										}
									});
									let cg = new THREE.CircleGeometry(225, 32);
									cg.translate(offsetX + entity.position.x, offsetY + entity.position.y, entity.position.z );
									let circle = new THREE.Mesh(cg, seatMat);
									scene.add(circle);
								}
							}
						}
					}
					let lines2 = new THREE.LineSegments(lnGeometry, material);
					
					var bbox = new THREE.Box3().setFromObject(lines2);
					planMinX = Math.min(planMinX, bbox.min.x);
					planMinY = Math.min(planMinY, bbox.min.y);
					planMaxX = Math.max(planMaxX, bbox.max.x);
					planMaxY = Math.max(planMaxY, bbox.max.y);
					
					scene.add(lines2);
				}
			}
		}
		if(planMaxX - planMinX > 0 && planMaxY - planMinY > 0) {
			zoomFactor = Math.max(planMaxY - planMinY, planMaxX - planMinX)*0.5;
			minZoomFactor = 0.001 * zoomFactor;
			maxZoomFactor = 1000 * zoomFactor;
			eye.x = (planMaxX + planMinX)*0.5;
			eye.y = (planMaxY + planMinY)*0.5;
			recalcView();
		}
	} catch(err) {
    	return console.error(err.stack);
	}
}
function exportPlan() {
}
function readSingleFile(evnt) {
    var f = evnt.target.files[0];
    if (f) {
      var r = new FileReader();
      r.onload = function(e) {
	      var contents = e.target.result;
	      readDXF(contents);
     }
      r.readAsText(f);
    } else {
      alert("Failed to load file");
    }
}
function zoomBy(dzf, mouseX, mouseY) {
	var pzf = zoomFactor;
	zoomFactor = Math.max(minZoomFactor, Math.min(zoomFactor * dzf, maxZoomFactor));
	if(mouseX && mouseY) {
		eye.x -= 2 * (zoomFactor - pzf) * ratio * (mouseX - width*0.5) * iWidth;
		eye.y += 2 * (zoomFactor - pzf) * (mouseY - height*0.5) * iHeight;
	}
	recalcView();
}
function panBy(dx, dy) {
	eye.x -= 2 * zoomFactor * ratio * dx * iWidth;
	eye.y += 2 * zoomFactor * dy * iHeight;
	recalcView();
}
function recalcView() {
	camera.left = -zoomFactor * ratio;
	camera.right = zoomFactor * ratio;
	camera.top = zoomFactor;
	camera.bottom = -zoomFactor;
	camera.setViewOffset(2*zoomFactor*ratio, -2*zoomFactor, eye.x, eye.y, 2*zoomFactor*ratio, -2*zoomFactor);
	camera.updateProjectionMatrix();
}
function loadListeners(canvas) {
	canvas.addEventListener("keydown", function(e) {
		e = e || window.event;
		switch(e.keyCode) {
			case 38: // up
				panBy(0, 10);
				break;
			case 40: // down
				panBy(0, -10);
				break;
			case 37: // left
				panBy(10, 0);
				break
			case 39: // right
				panBy(-10, 0);
				break;
		}
	}, false);
	var mouseDown = false;
	var mPreviousX, mPreviousY;
	canvas.addEventListener("mousedown", function(e) {
		mouseDown = true;
	}, false);
	canvas.addEventListener("mouseup", function(e) {
		mouseDown = false;
		mPreviousX = null;
		mPreviousY = null;
	}, false);
	canvas.addEventListener("mousemove", function(e) {
		e = e || window.event;
		if(mouseDown) {
			var x = e.pageX;
			var y = e.pageY;
			if(!mPreviousX) mPreviousX = x;
			if(!mPreviousY) mPreviousY = y;
			var dx = x - mPreviousX;
			var dy = y - mPreviousY;
			panBy(dx, dy);
			mPreviousX = x;
			mPreviousY = y;
		}
	}, false); 
	
	// document.addEventListener("dragover", _onDragOver, false);

	function MouseWheelHandler(e) {
		var delta = Math.max(-1, Math.min(1, (e.wheelDelta || -e.detail)));
		if(delta > 0)
			zoomBy(0.80, e.pageX, e.pageY);
		else if(delta < 0)
			zoomBy(1.25, e.pageX, e.pageY);
	}
	
	if (document.addEventListener) {
		// IE9, Chrome, Safari, Opera
		canvas.addEventListener("mousewheel", MouseWheelHandler, false);
		// Firefox
		canvas.addEventListener("DOMMouseScroll", MouseWheelHandler, false);
	}
	// IE 6/7/8
	else canvas.attachEvent("onmousewheel", MouseWheelHandler);
}

function onWindowResize(){
	width = window.innerWidth - 15;
	height = window.innerHeight - 30;
	iWidth = 1.0/width;
	iHeight = 1.0/height;
	ratio = width*iHeight;
	recalcView();
    renderer.setSize( width, height );
}

document.addEventListener('DOMContentLoaded', function() {
	document.getElementById('fileinput').addEventListener('change', readSingleFile, false);
	
	width = window.innerWidth - 15;
	height = window.innerHeight - 30;
	iWidth = 1.0/width;
	iHeight = 1.0/height;
	ratio = width*iHeight;
	var ozf  = 0.002;
		
	camera = new THREE.OrthographicCamera(
		-zoomFactor * ratio,
		zoomFactor * ratio,
		zoomFactor,
		-zoomFactor,
		3,
		7
	);
	camera.position.z = 5;
	renderer = new THREE.WebGLRenderer();
	renderer.setSize(width, height);
	renderer.setClearColor(0xFFFFFF, 1);
	document.body.appendChild(renderer.domElement);
	addAxes(scene, zoomFactor);
	var render = function () {
		requestAnimationFrame(render);
		renderer.render(scene, camera);
	};
	loadListeners(renderer.domElement);
	
	window.addEventListener( 'resize', onWindowResize, false );

	render();
}, true);
			
function addAxes(scene, sz) {
	'use strict'
	if(!sz) sz = 1.0;
	var gm, vv, line, mat;
	gm = new THREE.BufferGeometry();
	vv = new Float32Array([
		0, 0,  0,
		sz, 0,  0
	]);
	gm.addAttribute('position', new THREE.BufferAttribute(vv, 3));
	mat = new THREE.LineBasicMaterial({color: 0xFF0000});
	line = new THREE.LineSegments(gm, mat);
	scene.add(line);
	gm = new THREE.BufferGeometry();
	vv = new Float32Array([
		0, 0,  0,
		0, sz,  0
	]);
	gm.addAttribute('position', new THREE.BufferAttribute(vv, 3));
	mat = new THREE.LineBasicMaterial({color: 0x00FF00});
	line = new THREE.LineSegments(gm, mat);
	scene.add(line);
}
if (!String.prototype.endsWith) {
  String.prototype.endsWith = function(searchString, position) {
      var subjectString = this.toString();
      if (typeof position !== 'number' || !isFinite(position) || Math.floor(position) !== position || position > subjectString.length) {
        position = subjectString.length;
      }
      position -= searchString.length;
      var lastIndex = subjectString.lastIndexOf(searchString, position);
      return lastIndex !== -1 && lastIndex === position;
  };
}
if (!String.prototype.startsWith) {
    String.prototype.startsWith = function(searchString, position){
      position = position || 0;
      return this.substr(position, searchString.length) === searchString;
  };
}
var obsRounds
var roundIDprefix = "obs_round_";

function initModal() {
	if(!obsRounds) obsRounds = ["10:00"];
	generateRoundElms();
	$("#startDate").datepicker('update', getNextMonday(new Date()));
	$("#endDate").datepicker('update', getNextFriday(new Date()));
}
function generateDefaultRounds() {
	obsRounds.length = 0;
	obsRounds.push("9:00");
	obsRounds.push("10:00");
	obsRounds.push("11:30");
	obsRounds.push("12:30");
	obsRounds.push("13:30");
	obsRounds.push("15:00");
	obsRounds.push("16:00");
	obsRounds.push("17:00");
	obsRounds.push("18:00");
	generateRoundElms();
}
function deleteRound(roundIdx) {
	if (roundIdx > -1) {
    	obsRounds.splice(roundIdx, 1);
	}
	generateRoundElms();
}
function updateRound(roundIdx) {
	var newVal = document.getElementById(roundIDprefix + roundIdx).value;
	obsRounds[roundIdx] = newVal;
}
function addRound() {
	let round = obsRounds[obsRounds.length - 1];
	let time = round.split(":");
	let hour = parseInt(time[0]);
	if(hour) 
	obsRounds.push((hour + 1) + ":" + time[1]);
	generateRoundElms();
}
function generateRoundElms() {
	var parentElm = document.getElementById("obsRoundsGroup");
	while (parentElm.hasChildNodes()) {
    	parentElm.removeChild(parentElm.lastChild);
	}
	for(let roundIdx in obsRounds) {
		let round = obsRounds[roundIdx];
		let inp = document.createElement('input');
		inp.setAttribute("class","form-control");
		inp.setAttribute("id",roundIDprefix + roundIdx);
		inp.setAttribute("style","float: left; width:68.5%;margin-top: 10px;");
		inp.setAttribute("value", round);
		inp.setAttribute("oninput","updateRound(" + roundIdx + ")");
		parentElm.appendChild(inp);
		let btn = document.createElement('button');
		btn.setAttribute("type","button");
		btn.setAttribute("class","btn btn-warning");
		btn.setAttribute("style","float: right; width:28.5%;margin-top: 10px;");
		btn.setAttribute("onclick","deleteRound(" + roundIdx + ")");
		btn.innerHTML = "Delete";
		parentElm.appendChild(btn);
	}
}

function exportData() {
	let startDate = $("#startDate").datepicker('getDate');
	let endDate = $("#endDate").datepicker('getDate');
	let incWeekends = $("#incWeekends").prop('checked');
	let roundDuration =  $("#roundDuration").val();
	let currDate = new Date(startDate);
	let dayid = -1;
	let allRounds = [];
	while (currDate <= endDate) {
		dayid++;
		currDate.setDate(currDate.getDate() + 1);
		let roundid = -1;
		for(let rnd of obsRounds) {
			roundid++;
			let time = rnd.split(":");
			let hour = parseInt(time[0]);
			let minutes = parseInt(time[1]);
			currDate.setMilliseconds(0);
			currDate.setSeconds(0);
			currDate.setMinutes(minutes);
			currDate.setHours(hour);
			let starttime = currDate.valueOf();
			dateAdd(currDate, 'minute', parseInt(roundDuration));
			allRounds.push({
				dayid: dayid,
				roundid: roundid,
				starttime: starttime,
				endtime: currDate.valueOf()
			});
		}
	}
		
	var sqliteCallback = function(){
		var db = new SQL.Database();
		
		db.exec("BEGIN TRANSACTION;");
		
		db.run("PRAGMA user_version = " + DATABASE_VERSION);
		
		for(let tableID of Object.keys(Table)) {
			let sqlstr = getCreateStatement(Table[tableID]);
			db.run(sqlstr);
		}

		insertKnownProperties(db);
		
		let spaceid = -1;
		let lineStringCount = -1;
		for(let spaceName of Object.keys(spaces)) {
			let space = spaces[spaceName];
			spaceid++;
			let sqlstr = "INSERT INTO " + Table.SPACES.name + "("
				+ Column.SPACES_ID.name
				+ ","	+ Column.SPACES_ALIAS.name
				+ ","	+ Column.SPACES_SPACE_NAME.name
				+ ","	+ Column.SPACES_FLOOR_NAME.name
				+ ","	+ Column.SPACES_BUILDING_NAME.name
				+ ","	+ Column.SPACES_DISPLAY_ORDER.name
				+ ") VALUES ("
				+ spaceid
				+ ",'"	+ spaceName + "'"
				+ ",'"	+ spaceName + "'"
				+ ",'"	+ spaceName + "'"
				+ ",'"	+ spaceName + "'"
				+ ","	+ spaceid
				+ ");";
			db.run(sqlstr);
			for(let ent of space.predefEntities) {
				sqlstr = "INSERT INTO " + Table.PERSISTENT_ENTITIES.name + "("
					+ Column.PERSISTENT_ENTITIES_ORIGINAL_ID.name
					+ ","	+ Column.PERSISTENT_ENTITIES_SPACE_ID.name
					+ ","	+ Column.PERSISTENT_ENTITIES_TYPE.name
					+ ","	+ Column.PERSISTENT_ENTITIES_STATE.name
					+ ","	+ Column.PERSISTENT_ENTITIES_ANGLE.name
					+ ","	+ Column.PERSISTENT_ENTITIES_POS_X.name
					+ ","	+ Column.PERSISTENT_ENTITIES_POS_Y.name
					+ ") VALUES ("
					+ ent.id
					+ ","	+ spaceid
					+ ","	+ 1 // ideally here find  from the types table
					+ ","	+ 0 // find from the typestates table (for the above type the default state)
					+ ","	+ 0
					+ ","	+ ent.position.x
					+ ","	+ ent.position.y
					+ ");";
				db.run(sqlstr);
			}
			for(let rnd of allRounds) {
				sqlstr = "INSERT INTO " + Table.SNAPSHOTS.name + "("
					+ Column.SNAPSHOTS_DAY_ID.name
					+ ","	+ Column.SNAPSHOTS_ROUND_ID.name
					+ ","	+ Column.SNAPSHOTS_SPACE_ID.name
					+ ","	+ Column.SNAPSHOTS_START_TIMESTAMP.name
					+ ","	+ Column.SNAPSHOTS_END_TIMESTAMP.name
					+ ") VALUES ("
					+ rnd.dayid
					+ ","	+ rnd.roundid
					+ ","	+ spaceid
					+ ","	+ rnd.starttime
					+ ","	+ rnd.endtime
					+ ");";
				db.run(sqlstr);
			}
			for(let lineString of space.lineStrings) {
				lineStringCount++;
				sqlstr = "INSERT INTO " + Table.LINE_STRINGS.name + "("
					+ Column.LINE_STRINGS_ID.name
					+ ","	+ Column.LINE_STRINGS_SPACE_ID.name
					+ ") VALUES ("
					+ lineStringCount
					+ ","	+ spaceid
					+ ");";
				db.run(sqlstr);
				for(let index in lineString) {
					let vertex = lineString[index];
					sqlstr = "INSERT INTO " + Table.LINE_STRING_VERTICES.name + "("
						+ Column.LINE_STRING_VERTICES_LINE_STRING_ID.name
						+ ","	+ Column.LINE_STRING_VERTICES_INDEX.name
						+ ","	+ Column.LINE_STRING_VERTICES_POS_X.name
						+ ","	+ Column.LINE_STRING_VERTICES_POS_Y.name
						+ ") VALUES ("
						+ lineStringCount
						+ ","	+ index
						+ ","	+ vertex[0]
						+ ","	+ vertex[1]
						+ ");";
					db.run(sqlstr);
				}
			}
		}
		
		db.exec("COMMIT;");
		
		var binaryArray = db.export();
        var blob = new Blob([binaryArray]);
        saveAs(blob, "data.db");
	}
	loadJS('external/js/sql.js', sqliteCallback, document.body);

}

// ---------------------------------------
// ---------------------------------------
// ---------------------------------------
// ---------------------------------------
function getInsertFlagStatement(vals) {
	return "INSERT INTO " + Table.ACTIVITY_ENTITY_FLAGS.name + " (" 
		+ Column.ACTIVITY_ENTITY_FLAGS_ID.name 
        + ", " + Column.ACTIVITY_ENTITY_FLAGS_DESCRIPTION.name
        + ") VALUES (" + vals + ")";
}
function getInsertTypeStatement(vals) {
	return "INSERT INTO " + Table.ACTIVITY_ENTITY_TYPES.name + " ("
        + Column.ACTIVITY_ENTITY_TYPES_ID.name
        + ", " + Column.ACTIVITY_ENTITY_TYPES_NAME.name
        + ", " + Column.ACTIVITY_ENTITY_TYPES_SIZE.name
        + ", " + Column.ACTIVITY_ENTITY_TYPES_IS_DEFAULT_TYPE.name
        + ") VALUES (" + vals + ")";
}
function getInsertTypeStateStatement(vals) {
	return "INSERT INTO " + Table.ACTIVITY_ENTITY_TYPE_STATES.name + " ("
        + Column.ACTIVITY_ENTITY_TYPE_STATES_TYPE_ID.name
        + ", " + Column.ACTIVITY_ENTITY_TYPE_STATES_ID.name
        + ", " + Column.ACTIVITY_ENTITY_TYPE_STATES_STATE_NAME.name
        + ", " + Column.ACTIVITY_ENTITY_TYPE_STATES_IS_DEFAULT_TYPE_STATE.name
        + ", " + Column.ACTIVITY_ENTITY_TYPE_STATES_IS_DEFAULT_INTERACT_TYPE_STATE.name
        + ", " + Column.ACTIVITY_ENTITY_TYPE_STATES_STATE_ORDER.name
        + ", " + Column.ACTIVITY_ENTITY_TYPE_STATES_CAN_INTERACT.name
        + ", " + Column.ACTIVITY_ENTITY_TYPE_STATES_COLOR.name
        + ", " + Column.ACTIVITY_ENTITY_TYPE_STATES_IS_PLACEHOLDER_STATE.name
        + ", " + Column.ACTIVITY_ENTITY_TYPE_STATES_IN_ROTATION.name
        + ") VALUES (" + vals + ")";
}
function insertKnownProperties(db) {
	db.run(getInsertFlagStatement("0, 'None'"));
	db.run(getInsertFlagStatement("1, 'On the Phone'"));
	db.run(getInsertTypeStatement("-3, 'ROUND_IS_EMPTY', 0.450, 0"));
	db.run(getInsertTypeStatement("-2, 'COMMENT_ROUND', 0.450, 0"));
	db.run(getInsertTypeStatement("-1, 'COMMENT_POINT', 0.450, 0"));
	db.run(getInsertTypeStatement("0, 'PERSON', 0.450, 1"));
	db.run(getInsertTypeStatement("1, 'SEAT', 0.450, 0"));
	db.run(getInsertTypeStatement("2, 'OBJECT', 0.450, 0"));
	db.run(getInsertTypeStateStatement("-3, '0', 'DEFAULT', 1, 0, 0, 0, '#FF999999', 1, 1"));
	db.run(getInsertTypeStateStatement("-2, '0', 'DEFAULT', 1, 0, 0, 0, '#FF999999', 1, 1"));
	db.run(getInsertTypeStateStatement("-1, '0', 'SPECIAL', 1, 0, 0, 0, '#FF999999', 1, 1"));
	db.run(getInsertTypeStateStatement("-1, '0', 'EMPTY', 0, 0, 1, 0, '#FF999999', 0, 1"));
	db.run(getInsertTypeStateStatement("0, '0', 'EMPTY', 0, 0, 0, 0, '#FF999999', 1, 1"));
	db.run(getInsertTypeStateStatement("0, '1', 'SEATED', 0, 0, 3, 1, '#FF00FF00', 0, 1"));
	db.run(getInsertTypeStateStatement("0, '2', 'STANDING', 1, 1, 1, 1, '#FFFF0000', 0, 1"));
	db.run(getInsertTypeStateStatement("0, '3', 'WALKING', 0, 0, 2, 1, '#FF0000FF', 0, 1"));
	db.run(getInsertTypeStateStatement("1, '0', 'EMPTY', 0, 0, 0, 0, '#FF999999', 1, 1"));
	db.run(getInsertTypeStateStatement("1, '1', 'SEATED', 1, 1, 1, 1, '#FF00FF00', 0, 1"));
	db.run(getInsertTypeStateStatement("1, '2', 'LOOKS_OCCUPIED', 0, 0, 2, 0, '#FFFF00FF', 0, 1"));
	db.run(getInsertTypeStateStatement("2, '0', 'DEFAULT', 1, 0, 0, 0, '#FF999999', 1, 1"));
}

// ---------------------------------------
// ---------------------------------------
// ---- FOUND FUNCTIONS ----
// ---------------------------------------
// ---------------------------------------

$(function () {
    $('.button-checkbox').each(function () {

        // Settings
        var $widget = $(this),
            $button = $widget.find('button'),
            $checkbox = $widget.find('input:checkbox'),
            color = $button.data('color'),
            settings = {
                on: {
                    icon: 'glyphicon glyphicon-check'
                },
                off: {
                    icon: 'glyphicon glyphicon-unchecked'
                }
            };

        // Event Handlers
        $button.on('click', function () {
            $checkbox.prop('checked', !$checkbox.is(':checked'));
            $checkbox.triggerHandler('change');
            updateDisplay();
        });
        $checkbox.on('change', function () {
            updateDisplay();
        });

        // Actions
        function updateDisplay() {
            var isChecked = $checkbox.is(':checked');

            // Set the button's state
            $button.data('state', (isChecked) ? "on" : "off");

            // Set the button's icon
            $button.find('.state-icon')
                .removeClass()
                .addClass('state-icon ' + settings[$button.data('state')].icon);

            // Update the button's color
            if (isChecked) {
                $button
                    .removeClass('btn-default')
                    .addClass('btn-' + color + ' active');
            }
            else {
                $button
                    .removeClass('btn-' + color + ' active')
                    .addClass('btn-default');
            }
        }

        // Initialization
        function init() {

            updateDisplay();

            // Inject the icon if applicable
            if ($button.find('.state-icon').length == 0) {
                $button.prepend('<i class="state-icon ' + settings[$button.data('state')].icon + '"></i> ');
            }
        }
        init();
    });
});
function getNextMonday(d) {
  d = new Date(d);
  var day = d.getDay(),
      diff = d.getDate() - day + (day == 0 ? -6:1); // adjust when day is sunday
  return new Date(d.setDate(diff + 7));
}

function getNextFriday(d) {
  d = new Date(d);
  var day = d.getDay(),
      diff = d.getDate() - day + (day == 0 ? -6:1); // adjust when day is sunday
  return new Date(d.setDate(diff + 7 + 5));
}
var loadJS = function(url, implementationCode, location){
    //url is URL of external file, implementationCode is the code
    //to be called from the file, location is the location to 
    //insert the <script> element

    var scriptTag = document.createElement('script');
    scriptTag.src = url;

    scriptTag.onload = implementationCode;
    scriptTag.onreadystatechange = implementationCode;

    location.appendChild(scriptTag);
};
/**
 * https://stackoverflow.com/questions/1197928/how-to-add-30-minutes-to-a-javascript-date-object
 * Adds time to a date. Modelled after MySQL DATE_ADD function.
 * Example: dateAdd(new Date(), 'minute', 30)  //returns 30 minutes from now.
 * 
 * @param date  Date to start with
 * @param interval  One of: year, quarter, month, week, day, hour, minute, second
 * @param units  Number of units of the given interval to add.
 */
function dateAdd(date, interval, units) {
  var ret = new Date(date); //don't change original date
  var checkRollover = function() { if(ret.getDate() != date.getDate()) ret.setDate(0);};
  switch(interval.toLowerCase()) {
    case 'year'   :  ret.setFullYear(ret.getFullYear() + units); checkRollover();  break;
    case 'quarter':  ret.setMonth(ret.getMonth() + 3*units); checkRollover();  break;
    case 'month'  :  ret.setMonth(ret.getMonth() + units); checkRollover();  break;
    case 'week'   :  ret.setDate(ret.getDate() + 7*units);  break;
    case 'day'    :  ret.setDate(ret.getDate() + units);  break;
    case 'hour'   :  ret.setTime(ret.getTime() + units*3600000);  break;
    case 'minute' :  ret.setTime(ret.getTime() + units*60000);  break;
    case 'second' :  ret.setTime(ret.getTime() + units*1000);  break;
    default       :  ret = undefined;  break;
  }
  return ret;
}