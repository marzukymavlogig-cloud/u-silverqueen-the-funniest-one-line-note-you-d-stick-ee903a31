# Cold Shower, Hot Water, Snack Tribute

![Last commit](https://img.shields.io/github/last-commit/marzukymavlogig-cloud/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)
![Repo size](https://img.shields.io/github/repo-size/marzukymavlogig-cloud/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)
![License](https://img.shields.io/github/license/marzukymavlogig-cloud/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31)

A one-line bathroom-mirror note, written by a tiny program: a small
sacrifice before breakfast, a cheer for the day ahead, and a modest
snack tax payable on return.

Entry for the make.fun bounty:
https://make.fun/bounty/u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node --experimental-strip-types main.ts
cat /tmp/out/entry.txt
```

The program writes its single line to `entry.txt` in
`$MAKEFUN_OUTPUT_DIR` (default `/output`), creating the directory if
needed. No dependencies, no network, one line — as a mirror note should be.
