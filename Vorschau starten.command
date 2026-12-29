#!/bin/bash
cd "$(dirname "$0")"
(sleep 1; open http://localhost:4791) &
python3 -m http.server 4791 --directory site
