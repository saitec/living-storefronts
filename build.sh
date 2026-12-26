#!/bin/sh
# Edit src/, then run this. The artifact holds 512 files at most, so scripts and styles ship as one file each.
cd "$(dirname "$0")" && (cd src && for f in catalog pages dark gpu splash layouts nights pdp story app; do cat $f.js; echo; done) > site/site.js && (cd src && cat shapes.css style.css; echo; cat pdp.css; echo; cat nights.css; echo; cat story.css) > site/site.css
