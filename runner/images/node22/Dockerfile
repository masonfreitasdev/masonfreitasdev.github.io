# Minimal Node.js workload image. Pin the base image by digest before production use.
FROM node:22-alpine

ENV NODE_ENV=production
WORKDIR /workspace

# Do not run customer workloads as root.
RUN addgroup -S -g 10001 shorehost     && adduser -S -D -H -u 10001 -G shorehost shorehost     && mkdir -p /workspace     && chown 10001:10001 /workspace

USER 10001:10001

# The orchestrator supplies the entry file as a validated argument.
ENTRYPOINT ["node"]
