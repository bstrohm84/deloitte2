#!/bin/sh
# cluster-article-1 delivery chain: localize on a whole-tree mirror (only our files written back),
# --check, delivery-lint, media-reconcile, davids-model-lint, sanitise. Reusable: UNIT=<unit> sh chain.sh
set -e
cd /workspace/9ca42fe4
U=${UNIT:-cluster-article-1}
W=stardust/.work/rollout/$U
T=/tmp/$U-mirror; rm -rf $T; mkdir -p $T; cp -r content $T/content
node stardust/scripts/deploy/localize-links.mjs --source-host www.deloitte.com --content $T/content > $W/localize.log
node stardust/scripts/deploy/localize-links.mjs --source-host www.deloitte.com --content $T/content --check > /dev/null
echo "localize --check: exit 0"
while read p; do
  [ -z "$p" ] && continue
  cp $T/content$p.html content$p.html
  node stardust/scripts/rollout/delivery-lint.mjs --file content$p.html --path $p | tail -1
  node stardust/scripts/rollout/media-reconcile.mjs --file content$p.html --deploy-host main--9ca42fe4--aemcoder.aem.live | tail -1
  node stardust/scripts/deploy/davids-model-lint.mjs content$p.html | tail -1
  node stardust/scripts/deploy/sanitise.js content$p.html | tail -1
done < $W/pages.txt
