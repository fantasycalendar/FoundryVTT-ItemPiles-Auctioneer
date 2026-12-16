// ESLint configuration for the module sources.
//
// The bundled `@typhonjs-fvtt/eslint-config-foundry.js` package only ships Foundry v10 globals, so it is not used here;
// the globals below cover the API surface available in Foundry v13/v14.
module.exports = {
	root: true,
	env: {
		browser: true,
		es2022: true
	},
	parserOptions: {
		ecmaVersion: 2022,
		sourceType: "module"
	},
	extends: ["eslint:recommended"],
	globals: {
		// Foundry namespaces
		CONFIG: "readonly",
		CONST: "readonly",
		Hooks: "readonly",
		canvas: "readonly",
		foundry: "readonly",
		game: "readonly",
		ui: "readonly",
		// Foundry helpers
		debounce: "readonly",
		deepClone: "readonly",
		duplicate: "readonly",
		encodeURL: "readonly",
		expandObject: "readonly",
		flattenObject: "readonly",
		fromUuid: "readonly",
		fromUuidSync: "readonly",
		getDocumentClass: "readonly",
		getProperty: "readonly",
		getTemplate: "readonly",
		getTexture: "readonly",
		hasProperty: "readonly",
		isNewerVersion: "readonly",
		isObjectEmpty: "readonly",
		loadTemplates: "readonly",
		loadTexture: "readonly",
		mergeObject: "readonly",
		randomID: "readonly",
		readTextFromFile: "readonly",
		renderTemplate: "readonly",
		saveDataToFile: "readonly",
		setProperty: "readonly",
		srcExists: "readonly",
		timeSince: "readonly",
		// Foundry classes. The deprecated V1 globals (`Application`, `Dialog`) are intentionally absent: use
		// `foundry.appv1.api.*` for the remaining V1 window and `foundry.applications.api.*` for V2.
		ActiveEffect: "readonly",
		Actor: "readonly",
		AudioHelper: "readonly",
		ChatMessage: "readonly",
		Collection: "readonly",
		CompendiumCollection: "readonly",
		Combat: "readonly",
		Combatant: "readonly",
		ContextMenu: "readonly",
		DocumentSheet: "readonly",
		DragDrop: "readonly",
		FilePicker: "readonly",
		Folder: "readonly",
		FormApplication: "readonly",
		FormDataExtended: "readonly",
		Handlebars: "readonly",
		ImagePopout: "readonly",
		Item: "readonly",
		JournalEntry: "readonly",
		KeyboardManager: "readonly",
		Macro: "readonly",
		MeasuredTemplate: "readonly",
		Note: "readonly",
		Playlist: "readonly",
		Roll: "readonly",
		RollTable: "readonly",
		Scene: "readonly",
		SortingHelpers: "readonly",
		TextEditor: "readonly",
		Tile: "readonly",
		Token: "readonly",
		TokenDocument: "readonly",
		User: "readonly",
		WorldCollection: "readonly"
	},
	// `vite.config.mjs` uses import attributes (`with { type: "json" }`) which the parser bundled with ESLint 8 cannot read.
	ignorePatterns: ["dist/", "node_modules/", ".vite-cache/", "*.svelte", "vite.config.mjs"],
	rules: {
		"no-empty": ["warn", { allowEmptyCatch: true }],
		"no-unused-vars": ["warn", { args: "none", caughtErrors: "none", varsIgnorePattern: "^_" }]
	}
};
