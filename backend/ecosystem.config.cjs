// PM2 configuration for the ShoreHost API itself.
// Bot processes are managed separately through src/process-manager.js.
module.exports = {
  apps: [{
    name: 'shorehost-api',
    script: './src/server.js',
    instances: 1,
    exec_mode: 'fork',
    autorestart: true,
    watch: false,
    min_uptime: '10s',
    max_restarts: 5,
    restart_delay: 3000,
    exp_backoff_restart_delay: 100,
    max_memory_restart: '300M',
    time: true,
    env: { NODE_ENV: 'production', PORT: 3000 }
  }]
};
