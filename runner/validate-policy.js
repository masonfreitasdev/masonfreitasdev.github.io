'use strict';

const assert = require('node:assert/strict');
const policy = require('./policy.json');

assert.equal(policy.status, 'design-only');
assert.equal(policy.runtime.networkMode, 'none', 'Customer networking must remain disabled until controlled egress exists.');
assert.equal(policy.runtime.user, '10001:10001', 'Workloads must not run as root.');
assert.equal(policy.runtime.readOnlyRootFilesystem, true);
assert.equal(policy.security.privileged, false);
assert.deepEqual(policy.security.capDrop, ['ALL']);
assert.equal(policy.security.hostPid, false);
assert.equal(policy.security.hostIpc, false);
assert.equal(policy.security.hostNetwork, false);
assert.equal(policy.security.mountDockerSocket, false);
assert.equal(policy.security.mountHostPaths, false);
assert.equal(policy.networking.allowUnrestrictedEgress, false);
assert.equal(policy.secrets.injectAtRuntimeOnly, true);
assert.equal(policy.secrets.writeToLogs, false);
assert.ok(policy.resources.memoryBytes <= 268435456, 'Memory limit must not exceed 256 MiB.');
assert.ok(policy.resources.pidsLimit <= 64, 'PID limit must not exceed 64.');

process.stdout.write('Runner policy checks passed. Customer execution remains disabled by default.\n');
