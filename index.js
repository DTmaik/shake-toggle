// Shake Toggle: turns the screen shake on or off.
exports.NetworkMod = function ShakeToggle(mod) {
    const P100 = mod.majorPatchVersion >= 92 && mod.majorPatchVersion < 115;

    function apply() {
        if (mod.clientInterface)
            mod.clientInterface.configureCameraShake(mod.settings.shakeEnabled, 1.0, 1.0);
    }

    mod.game.on('leave_loading_screen', () => mod.setTimeout(apply, 1000));
    if (mod.game.isIngame) apply();

    // Patch 100: the server sends screen shakes as well
    if (P100) mod.hook('S_CAMERA_SHAKE', 'raw', () => (mod.settings.shakeEnabled ? undefined : false));

    mod.command.add('shake', (arg) => {
        arg = (arg || '').toLowerCase();
        if (arg === 'on') mod.settings.shakeEnabled = true;
        else if (arg === 'off') mod.settings.shakeEnabled = false;
        else mod.settings.shakeEnabled = !mod.settings.shakeEnabled;

        apply();
        mod.command.message(`Screen shake: ${mod.settings.shakeEnabled ? 'ON' : 'OFF'}`);
    });
};
