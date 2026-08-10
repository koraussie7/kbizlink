#!/bin/bash
# KBizLink Place Graph pipeline (cron entrypoint)
# 1) OSM collect (idempotent upsert)
# 2) rule-based normalize + optional LLM enrich
set -e
cd /var/www/work-kbizlink
LOG=monitoring/logs/place-pipeline.log
echo "=== $(date -Is) pipeline start ===" >> $LOG
node --env-file=.env monitoring/jobs/pipeline.ts >> $LOG 2>&1
echo "=== $(date -Is) pipeline end ===" >> $LOG
