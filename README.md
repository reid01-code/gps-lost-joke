# gps-lost-joke

A tiny deterministic program that writes one joke in the voice of a GPS unit talking to a completely lost driver to /output/entry.txt and prints it.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22 or later, standard library only. It writes the same bytes on every run.
