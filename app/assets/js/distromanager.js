const { DistributionAPI } = require('helios-core/common')

const ConfigManager = require('./configmanager')

// LPM distribution url (GitHub Pages). Change this if the files are hosted elsewhere.
exports.REMOTE_DISTRO_URL = 'https://nusleee.github.io/lpm-distribution/distribution.json'

const api = new DistributionAPI(
    ConfigManager.getLauncherDirectory(),
    null, // Injected forcefully by the preloader.
    null, // Injected forcefully by the preloader.
    exports.REMOTE_DISTRO_URL,
    false
)

exports.DistroAPI = api
