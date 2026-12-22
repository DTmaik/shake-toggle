const DefaultSettings = {
    "shakeEnabled": false
};

module.exports = function MigrateSettings(from_ver, to_ver, settings) {
    if (from_ver === undefined || from_ver === null)
        return Object.assign({}, DefaultSettings, settings);
    return settings;
};
