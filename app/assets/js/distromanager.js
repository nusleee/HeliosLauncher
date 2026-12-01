const { DistributionAPI } = require('helios-core/common')

const ConfigManager = require('./configmanager')

// LPM 서버용 distribution.json 주소로 변경
exports.REMOTE_DISTRO_URL = 'https://YOUR_HOST_URL/distribution.json'

const api = new DistributionAPI(
    ConfigManager.getLauncherDirectory(),
    null, // Injected forcefully by the preloader.
    null, // Injected forcefully by the preloader.
    exports.REMOTE_DISTRO_URL,
    false
)

exports.DistroAPI = api
