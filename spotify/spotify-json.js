// Keep all query values opaque except for the single intended parameter.
(function () {
    "use strict";
    function rewrite(url) {
        if (typeof url !== "string" || url.length > 16384 || /[\r\n]/.test(url)) return {};
        const target = /^(https:\/\/(?:spclient\.wg\.spotify\.com|[a-zA-Z0-9-]+-spclient\.spotify\.com))(?::443)?(\/(?:artistview\/v1\/artist|album-entity-view\/v2\/album)\/[^?#]*)(\?[^#]*)?(#.*)?$/;
        const match = target.exec(url);
        if (!match) return {};
        const query = (match[3] || "").replace(/^\?platform=iphone(?=&|$)|&platform=iphone(?=&|$)/,
            part => part[0] + "platform=ipad");
        const next = match[1] + match[2] + query + (match[4] || "");
        return next === url ? {} : { url: next };
    }
    let result = {};
    try {
        result = rewrite($request.url);
    } catch (_) {
        // Pass through without logging the request or calling a notification API.
    }
    $done(result);
})();
