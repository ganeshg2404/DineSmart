
/* =====================================
   DINESMART - GLOBAL API CONFIGURATION
===================================== */

(function () {

    "use strict";

    const isLocal = [
        "localhost",
        "127.0.0.1"
    ].includes(window.location.hostname);

    const isLiveServer =
        isLocal && window.location.port !== "8080";

    window.DINESMART_CONFIG = Object.freeze({

        API_BASE_URL: isLiveServer
            ? "http://127.0.0.1:8080/api"
            : window.location.origin + "/api",

        ENVIRONMENT: isLocal
            ? "development"
            : "production"

    });

})();
