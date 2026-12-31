'use strict';

// SECURITY: Direct PM2 execution of customer code is intentionally disabled.
// PM2 supervises the ShoreHost API only. Customer workloads must use the
// isolated container runner after its host-side security controls are deployed.

function disabled() {
  throw new Error('Direct PM2 customer bot execution is disabled. Use the isolated container runner.');
}

module.exports = {
  startBot: disabled,
  restartBot: disabled,
  stopBot: disabled,
  getBotStatus: disabled
};
