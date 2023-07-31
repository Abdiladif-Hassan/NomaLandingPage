const withPlugins = require('next-compose-plugins');
const withImages = require("next-images");


/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  transpilePackages: ['three'],
  images: {
    disableStaticImages: true,
    },
}
 
//module.exports = nextConfig
module.exports = withPlugins([withImages], nextConfig);