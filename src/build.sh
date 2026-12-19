#!/bin/sh
# Rebuild the game: src/*.js + src/v1.html + src/faces -> ../index.html
cd "$(dirname "$0")" && python3 asm.py && python3 build.py
