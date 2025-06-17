module.exports = {
  apps: [
    {
      name: "salon_website",
      script: "./.output/server/index.mjs",
      exec_mode: "cluster",
      instances: "max",
      watch: false,
      env: {
        HOST: "0.0.0.0",
        PORT: process.env.PORT,
        NODE_ENV: "production",
      },
    },
  ],
};
