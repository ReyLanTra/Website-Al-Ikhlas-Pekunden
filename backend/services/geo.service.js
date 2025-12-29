const geoip = require("geoip-lite");

exports.lookup = async (ip) => {
  const geo = geoip.lookup(ip);
  if (!geo) return null;

  return {
    country: geo.country,
    city: geo.city,
    region: geo.region,
    lat: geo.ll[0],
    lon: geo.ll[1]
  };
};