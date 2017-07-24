'use strict'
// This version needs to match to the app's version for things to work
var DATABASE_VERSION = 1;
var Column = {
	SNAPSHOT_ENTITIES_ID: {name: "snapshot_entity_id", type: "INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL"},
	SNAPSHOT_ENTITIES_PERSISTENT_ID: {name: "persistent_id", type: "INTEGER"},
	SNAPSHOT_ENTITIES_SNAPSHOT_ID: {name: "snapshot_id", type: "INTEGER NOT NULL"},
	SNAPSHOT_ENTITIES_TYPE: {name: "entity_type_id", type: "INTEGER NOT NULL"},
	SNAPSHOT_ENTITIES_STATE: {name: "state", type: "INTEGER NOT NULL"},
	SNAPSHOT_ENTITIES_FLAG_BIT: {name: "flag_bit", type: "INTEGER"},
	SNAPSHOT_ENTITIES_ANGLE: {name: "angle", type: "REAL"},
	SNAPSHOT_ENTITIES_POS_X: {name: "pos_x", type: "REAL"},
	SNAPSHOT_ENTITIES_POS_Y: {name: "pos_y", type: "REAL"},
	SNAPSHOT_ENTITIES_TIMESTAMP: {name: "timestamp", type: "BIGINT"},
	SNAPSHOT_ENTITIES_USER_COMMENT: {name: "user_comment", type: "TEXT"},
	SNAPSHOT_ENTITIES_SYSTEM_COMMENT: {name: "system_comment", type: "TEXT"},

	INTERACTIONS_ID: {name: "interaction_id", type: "INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL"},
	INTERACTIONS_SNAPSHOT_ID: {name: "snapshot_id", type: "INTEGER"},
	INTERACTIONS_TYPE: {name: "type", type: "INTEGER"},

	INTERACTION_ENTITIES_INTERACTION_ID: {name: "interaction_id", type: "INTEGER NOT NULL"},
	INTERACTION_ENTITIES_ENTITY_ID: {name: "entity_id", type: "INTEGER NOT NULL"},

	SPACES_ID: {name: "space_id", type: "INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL"},
	SPACES_ALIAS: {name: "alias", type: "TEXT"},
	SPACES_SPACE_NAME: {name: "space_name", type: "TEXT"},
	SPACES_FLOOR_NAME: {name: "floor_name", type: "TEXT"},
	SPACES_BUILDING_NAME: {name: "building_name", type: "TEXT"},
	SPACES_DISPLAY_ORDER: {name: "display_order", type: "INTEGER"},

	PERSISTENT_ENTITIES_ID: {name: "persistent_id", type: "INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL"},
	PERSISTENT_ENTITIES_ORIGINAL_ID: {name: "original_id", type: "INTEGER"},
	PERSISTENT_ENTITIES_SPACE_ID: {name: "space_id", type: "INTEGER"},
	PERSISTENT_ENTITIES_TYPE: {name: "entity_type_id", type: "INTEGER"},
	PERSISTENT_ENTITIES_STATE: {name: "state", type: "INTEGER"},
	PERSISTENT_ENTITIES_ANGLE: {name: "angle", type: "REAL"},
	PERSISTENT_ENTITIES_POS_X: {name: "pos_x", type: "REAL"},
	PERSISTENT_ENTITIES_POS_Y: {name: "pos_y", type: "REAL"},

	SNAPSHOTS_ID: {name: "snapshot_id", type: "INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL"},
	SNAPSHOTS_DAY_ID: {name: "day_id", type: "INTEGER"},
	SNAPSHOTS_ROUND_ID: {name: "round_id", type: "INTEGER"},
	SNAPSHOTS_SPACE_ID: {name: "space_id", type: "INTEGER"},
	SNAPSHOTS_START_TIMESTAMP: {name: "start_timestamp", type: "BIGINT"},
	SNAPSHOTS_END_TIMESTAMP: {name: "end_timestamp", type: "BIGINT"},

	ENTITY_FLAGS_ID: {name: "flag_id", type: "INTEGER PRIMARY KEY"},
	ENTITY_FLAGS_DESCRIPTION: {name: "description", type: "TEXT"},

	ENTITY_TYPES_ID: {name: "entity_type_id", type: "INTEGER PRIMARY KEY"},
	ENTITY_TYPES_NAME: {name: "name", type: "TEXT NOT NULL"},
	ENTITY_TYPES_RADIUS: {name: "radius", type: "REAL NOT NULL"},

	ENTITY_TYPE_STATES_TYPE_ID: {name: "entity_type_id", type: "INTEGER NOT NULL"},
	ENTITY_TYPE_STATES_STATE_NAME: {name: "entity_state", type: "TEXT"},
	ENTITY_TYPE_STATES_IS_DEFAULT_TYPE_STATE: {name: "is_default_type_state", type: "INTEGER"},
	ENTITY_TYPE_STATES_IS_DEFAULT_INTERACT_TYPE_STATE: {name: "is_default_interact_type_state", type: "INTEGER"},
	ENTITY_TYPE_STATES_STATE_ORDER: {name: "state_order", type: "INTEGER NOT NULL"},
	ENTITY_TYPE_STATES_CAN_INTERACT: {name: "can_interact", type: "INTEGER NOT NULL"},
	ENTITY_TYPE_STATES_COLOR: {name: "color", type: "INTEGER NOT NULL"},

	INTERACTION_TYPES_ID: {name: "interaction_type_id", type: "INTEGER PRIMARY KEY"},
	INTERACTION_TYPES_NAME: {name: "name", type: "TEXT NOT NULL"},
	
	LINE_STRINGS_ID: {name: "line_string_id", type: "INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL"},
	LINE_STRINGS_SPACE_ID: {name: "space_id", type: "INTEGER NOT NULL"},
	
	LINE_STRING_VERTICES_LINE_STRING_ID: {name: "line_string_id", type: "INTEGER NOT NULL"},
	LINE_STRING_VERTICES_INDEX: {name: "idx", type: "INTEGER NOT NULL"},
	LINE_STRING_VERTICES_POS_X: {name: "pos_x", type: "REAL NOT NULL"},
	LINE_STRING_VERTICES_POS_Y: {name: "pos_y", type: "REAL NOT NULL"},
	
	SNAPSHOT_TRACES_ID: {name: "snapshot_trace_id", type: "INTEGER PRIMARY KEY AUTOINCREMENT"},
	SNAPSHOT_TRACES_SNAPSHOT_ID: {name: "snapshot_id", type: "INTEGER NOT NULL"},
	SNAPSHOT_TRACES_TYPE: {name: "trace_type_id", type: "INTEGER NOT NULL"},
	SNAPSHOT_TRACES_USER_COMMENT: {name: "user_comment", type: "TEXT"},
	SNAPSHOT_TRACES_SYSTEM_COMMENT: {name: "system_comment", type: "TEXT"},
	SNAPSHOT_TRACES_EXTENDS_TRACE_ID: {name: "extends_trace_id", type: "INTEGER"},

	TRACE_VERTICES_TRACE_ID: {name: "snapshot_trace_id", type: "INTEGER NOT NULL"},
	TRACE_VERTICES_VERTEX_ID: {name: "trace_vertex_id", type: "INTEGER PRIMARY KEY AUTOINCREMENT"},
	TRACE_VERTICES_POS_X: {name: "pos_x", type: "REAL NOT NULL"},
	TRACE_VERTICES_POS_Y: {name: "pos_y", type: "REAL NOT NULL"},
	TRACE_VERTICES_TIMESTAMP: {name: "timestamp", type: "BIGINT NOT NULL"},
	TRACE_VERTICES_STATE: {name: "state", type: "INTEGER"},

	TRACE_TYPES_ID: {name: "trace_type_id", type: "INTEGER PRIMARY KEY"},
	TRACE_TYPES_NAME: {name: "name", type: "TEXT NOT NULL"},
	TRACE_TYPES_FADE_AFTER_MILLIS: {name: "fade_after_millis", type: "INTEGER NOT NULL"}
}


Object.freeze(Column);

var Table = {
	SNAPSHOT_ENTITIES: { name: "snapshot_entities", columns : [
		Column.SNAPSHOT_ENTITIES_ID,
		Column.SNAPSHOT_ENTITIES_PERSISTENT_ID,
		Column.SNAPSHOT_ENTITIES_SNAPSHOT_ID,
		Column.SNAPSHOT_ENTITIES_TYPE,
		Column.SNAPSHOT_ENTITIES_STATE,
		Column.SNAPSHOT_ENTITIES_FLAG_BIT,
		Column.SNAPSHOT_ENTITIES_ANGLE,
		Column.SNAPSHOT_ENTITIES_POS_X,
		Column.SNAPSHOT_ENTITIES_POS_Y,
		Column.SNAPSHOT_ENTITIES_TIMESTAMP,
		Column.SNAPSHOT_ENTITIES_USER_COMMENT,
		Column.SNAPSHOT_ENTITIES_SYSTEM_COMMENT
	]},
	INTERACTIONS: { name: "interactions", columns: [
		Column.INTERACTIONS_ID,
		Column.INTERACTIONS_SNAPSHOT_ID,
		Column.INTERACTIONS_TYPE
	]},
	INTERACTION_ENTITIES: { name: "interaction_entities", columns: [
		Column.INTERACTION_ENTITIES_INTERACTION_ID,
		Column.INTERACTION_ENTITIES_ENTITY_ID
	]},
	SPACES: { name: "spaces", columns: [
		Column.SPACES_ID,
		Column.SPACES_ALIAS,
		Column.SPACES_SPACE_NAME,
		Column.SPACES_FLOOR_NAME,
		Column.SPACES_BUILDING_NAME,
		Column.SPACES_DISPLAY_ORDER
	]},
	PERSISTENT_ENTITIES: { name: "persistent_entities", columns: [
		Column.PERSISTENT_ENTITIES_ID,
		Column.PERSISTENT_ENTITIES_ORIGINAL_ID,
		Column.PERSISTENT_ENTITIES_SPACE_ID,
		Column.PERSISTENT_ENTITIES_TYPE,
		Column.PERSISTENT_ENTITIES_STATE,
		Column.PERSISTENT_ENTITIES_ANGLE,
		Column.PERSISTENT_ENTITIES_POS_X,
		Column.PERSISTENT_ENTITIES_POS_Y
	]},
	SNAPSHOTS: { name: "snapshots", columns: [
		Column.SNAPSHOTS_ID,
		Column.SNAPSHOTS_DAY_ID,
		Column.SNAPSHOTS_ROUND_ID,
		Column.SNAPSHOTS_SPACE_ID,
		Column.SNAPSHOTS_START_TIMESTAMP,
		Column.SNAPSHOTS_END_TIMESTAMP
	]},
	ENTITY_FLAGS: { name: "entity_flags", columns: [
		Column.ENTITY_FLAGS_ID,
		Column.ENTITY_FLAGS_DESCRIPTION
	]},
	ENTITY_TYPES: { name: "entity_types", columns: [
		Column.ENTITY_TYPES_ID,
		Column.ENTITY_TYPES_NAME,
		Column.ENTITY_TYPES_RADIUS
	]},
	ENTITY_TYPE_STATES: { name: "entity_type_states", columns: [
		Column.ENTITY_TYPE_STATES_TYPE_ID,
		Column.ENTITY_TYPE_STATES_STATE_NAME,
		Column.ENTITY_TYPE_STATES_IS_DEFAULT_TYPE_STATE,
		Column.ENTITY_TYPE_STATES_IS_DEFAULT_INTERACT_TYPE_STATE,
		Column.ENTITY_TYPE_STATES_STATE_ORDER,
		Column.ENTITY_TYPE_STATES_CAN_INTERACT,
		Column.ENTITY_TYPE_STATES_COLOR
	]},
	INTERACTION_TYPES: { name: "interaction_types", columns: [
		Column.INTERACTION_TYPES_ID,
		Column.INTERACTION_TYPES_NAME
	]},
	LINE_STRINGS: {name: "line_strings", columns: [
		Column.LINE_STRINGS_ID,
		Column.LINE_STRINGS_SPACE_ID
	]},
	LINE_STRING_VERTICES: {name: "line_string_vertices", columns: [
		Column.LINE_STRING_VERTICES_LINE_STRING_ID,
		Column.LINE_STRING_VERTICES_INDEX,
		Column.LINE_STRING_VERTICES_POS_X,
		Column.LINE_STRING_VERTICES_POS_Y
	]},
	SNAPSHOT_TRACES: {name: "snapshot_traces", columns: [
		Column.SNAPSHOT_TRACES_ID,
		Column.SNAPSHOT_TRACES_SNAPSHOT_ID,
		Column.SNAPSHOT_TRACES_TYPE,
		Column.SNAPSHOT_TRACES_USER_COMMENT,
		Column.SNAPSHOT_TRACES_SYSTEM_COMMENT,
		Column.SNAPSHOT_TRACES_EXTENDS_TRACE_ID
	]},

	TRACE_VERTICES: {name: "trace_vertices", columns: [
		Column.TRACE_VERTICES_TRACE_ID,
		Column.TRACE_VERTICES_VERTEX_ID,
		Column.TRACE_VERTICES_POS_X,
		Column.TRACE_VERTICES_POS_Y,
		Column.TRACE_VERTICES_TIMESTAMP,
		Column.TRACE_VERTICES_STATE
	]},

	TRACE_TYPES: {name: "trace_types", columns: [
		Column.TRACE_TYPES_ID,
		Column.TRACE_TYPES_NAME,
		Column.TRACE_TYPES_FADE_AFTER_MILLIS
	]}
}

Object.freeze(Table);

function getCreateStatement(table) {
	var DATABASE_CREATE = "CREATE TABLE " + table.name + "( ";
	for (let column of table.columns) {
		if (column != table.columns[0]) {
			DATABASE_CREATE += ", ";
		}
		DATABASE_CREATE += column.name + " " + column.type;
	}
	DATABASE_CREATE += ")";
	return DATABASE_CREATE;
}

function getDeleteStatement(table) {
	return "DROP TABLE IF EXISTS " + table.name;
}