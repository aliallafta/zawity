// js/analytics-loader.js
(function() {
    const beacon = document.createElement('script');
    beacon.defer = true;
    beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    beacon.setAttribute('data-cf-beacon', '{"token": "bce55396d2a64550bbb9e131703399b8", "spa": false}');
    document.body.appendChild(beacon);
})();