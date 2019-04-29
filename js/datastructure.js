'use strict'
// This version needs to match to the app's version for things to work
var DATABASE_VERSION = 1;
var Column = {
	SNAPSHOT_ACTIVITY_ENTITIES_ID: {name: "snapshot_activity_entity_id", type: "INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL"},
	SNAPSHOT_ACTIVITY_ENTITIES_PERSISTENT_ID: {name: "persistent_id", type: "INTEGER"},
	SNAPSHOT_ACTIVITY_ENTITIES_SNAPSHOT_ID: {name: "snapshot_id", type: "INTEGER NOT NULL"},
	SNAPSHOT_ACTIVITY_ENTITIES_TYPE: {name: "activity_type_id", type: "INTEGER NOT NULL"},
	SNAPSHOT_ACTIVITY_ENTITIES_STATE: {name: "state", type: "INTEGER NOT NULL"},
	SNAPSHOT_ACTIVITY_ENTITIES_FLAG_BIT: {name: "flag_bit", type: "INTEGER"},
	SNAPSHOT_ACTIVITY_ENTITIES_ANGLE: {name: "angle", type: "REAL"},
	SNAPSHOT_ACTIVITY_ENTITIES_POS_X: {name: "pos_x", type: "REAL"},
	SNAPSHOT_ACTIVITY_ENTITIES_POS_Y: {name: "pos_y", type: "REAL"},
	SNAPSHOT_ACTIVITY_ENTITIES_TIMESTAMP: {name: "timestamp", type: "BIGINT"},
	SNAPSHOT_ACTIVITY_ENTITIES_USER_COMMENT: {name: "user_comment", type: "TEXT"},
	SNAPSHOT_ACTIVITY_ENTITIES_SYSTEM_COMMENT: {name: "system_comment", type: "TEXT"},

	COLLECTIONS_ID: {name: "collection_id", type: "INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL"},
	COLLECTIONS_SNAPSHOT_ID: {name: "snapshot_id", type: "INTEGER"},
	COLLECTIONS_TYPE: {name: "type", type: "INTEGER"},

	COLLECTION_TYPES_ID: {name: "collection_type_id", type: "INTEGER PRIMARY KEY"},
	COLLECTION_TYPES_NAME: {name: "name", type: "TEXT NOT NULL"},

	COLLECTION_ENTITIES_COLLECTION_ID: {name: "collection_id", type: "INTEGER NOT NULL"},
	COLLECTION_ENTITIES_ENTITY_ID: {name: "entity_id", type: "INTEGER NOT NULL"},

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

	ACTIVITY_ENTITY_FLAGS_ID: {name: "flag_id", type: "INTEGER PRIMARY KEY"},
	ACTIVITY_ENTITY_FLAGS_DESCRIPTION: {name: "description", type: "TEXT"},

	ACTIVITY_ENTITY_TYPES_ID: {name: "activity_type_id", type: "INTEGER PRIMARY KEY"},
	ACTIVITY_ENTITY_TYPES_NAME: {name: "name", type: "TEXT NOT NULL"},
	ACTIVITY_ENTITY_TYPES_SIZE: {name: "size", type: "REAL NOT NULL"},
	ACTIVITY_ENTITY_TYPES_IS_DEFAULT_TYPE: {name: "is_default_type", type: "INTEGER"},

	ACTIVITY_ENTITY_TYPE_STATES_ID: {name: "activity_entity_type_state_id", type: "INTEGER NOT NULL"},
	ACTIVITY_ENTITY_TYPE_STATES_TYPE_ID: {name: "activity_entity_type_id", type: "INTEGER NOT NULL"},
	ACTIVITY_ENTITY_TYPE_STATES_STATE_NAME: {name: "activity_entity_state", type: "TEXT"},
	ACTIVITY_ENTITY_TYPE_STATES_IS_DEFAULT_TYPE_STATE: {name: "is_default_type_state", type: "INTEGER NOT NULL"},
	ACTIVITY_ENTITY_TYPE_STATES_IS_DEFAULT_INTERACT_TYPE_STATE: {name: "is_default_interact_type_state", type: "INTEGER NOT NULL"},
	ACTIVITY_ENTITY_TYPE_STATES_STATE_ORDER: {name: "state_order", type: "INTEGER NOT NULL"},
	ACTIVITY_ENTITY_TYPE_STATES_CAN_INTERACT: {name: "can_interact", type: "INTEGER NOT NULL"},
	ACTIVITY_ENTITY_TYPE_STATES_COLOR: {name: "color", type: "INTEGER NOT NULL"},
    ACTIVITY_ENTITY_TYPE_STATES_IS_PLACEHOLDER_STATE: {name: "is_placeholder_state", type:"INTEGER NOT NULL"},
    ACTIVITY_ENTITY_TYPE_STATES_IN_ROTATION: {name: "in_rotation", type:"INTEGER NOT NULL"},
	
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

	TRACE_VERTICES_VERTEX_ID: {name: "trace_vertex_id", type: "INTEGER PRIMARY KEY AUTOINCREMENT"},
	TRACE_VERTICES_TRACE_ID: {name: "snapshot_trace_id", type: "INTEGER NOT NULL"},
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
	SNAPSHOT_ACTIVITY_ENTITIES: { name: "snapshot_activity_entities", columns : [
		Column.SNAPSHOT_ACTIVITY_ENTITIES_ID,
		Column.SNAPSHOT_ACTIVITY_ENTITIES_PERSISTENT_ID,
		Column.SNAPSHOT_ACTIVITY_ENTITIES_SNAPSHOT_ID,
		Column.SNAPSHOT_ACTIVITY_ENTITIES_TYPE,
		Column.SNAPSHOT_ACTIVITY_ENTITIES_STATE,
		Column.SNAPSHOT_ACTIVITY_ENTITIES_FLAG_BIT,
		Column.SNAPSHOT_ACTIVITY_ENTITIES_ANGLE,
		Column.SNAPSHOT_ACTIVITY_ENTITIES_POS_X,
		Column.SNAPSHOT_ACTIVITY_ENTITIES_POS_Y,
		Column.SNAPSHOT_ACTIVITY_ENTITIES_TIMESTAMP,
		Column.SNAPSHOT_ACTIVITY_ENTITIES_USER_COMMENT,
		Column.SNAPSHOT_ACTIVITY_ENTITIES_SYSTEM_COMMENT
	]},
	COLLECTIONS: { name: "collections", columns: [
		Column.COLLECTIONS_ID,
		Column.COLLECTIONS_SNAPSHOT_ID,
		Column.COLLECTIONS_TYPE
	]},
	COLLECTION_TYPES: { name: "collection_types", columns: [
		Column.COLLECTION_TYPES_ID,
		Column.COLLECTION_TYPES_NAME
	]},
	COLLECTION_ENTITIES: { name: "collection_entities", columns: [
		Column.COLLECTION_ENTITIES_COLLECTION_ID,
		Column.COLLECTION_ENTITIES_ENTITY_ID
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
	ACTIVITY_ENTITY_FLAGS: { name: "activity_entity_flags", columns: [
		Column.ACTIVITY_ENTITY_FLAGS_ID,
		Column.ACTIVITY_ENTITY_FLAGS_DESCRIPTION
	]},
	ACTIVITY_ENTITY_TYPES: { name: "activity_entity_types", columns: [
		Column.ACTIVITY_ENTITY_TYPES_ID,
		Column.ACTIVITY_ENTITY_TYPES_NAME,
		Column.ACTIVITY_ENTITY_TYPES_SIZE,
		Column.ACTIVITY_ENTITY_TYPES_IS_DEFAULT_TYPE
	]},
	ACTIVITY_ENTITY_TYPE_STATES: { name: "activity_entity_type_states", columns: [
		Column.ACTIVITY_ENTITY_TYPE_STATES_ID,
		Column.ACTIVITY_ENTITY_TYPE_STATES_TYPE_ID,
		Column.ACTIVITY_ENTITY_TYPE_STATES_STATE_NAME,
		Column.ACTIVITY_ENTITY_TYPE_STATES_IS_DEFAULT_TYPE_STATE,
		Column.ACTIVITY_ENTITY_TYPE_STATES_IS_DEFAULT_INTERACT_TYPE_STATE,
		Column.ACTIVITY_ENTITY_TYPE_STATES_STATE_ORDER,
		Column.ACTIVITY_ENTITY_TYPE_STATES_CAN_INTERACT,
		Column.ACTIVITY_ENTITY_TYPE_STATES_COLOR,
        Column.ACTIVITY_ENTITY_TYPE_STATES_IS_PLACEHOLDER_STATE,
        Column.ACTIVITY_ENTITY_TYPE_STATES_IN_ROTATION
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