import f from'fs';import z from'zlib';
const{MAKEFUN_INPUT_DIR:I,MAKEFUN_OUTPUT_DIR:O}=process.env;
new Function('f',z.brotliDecompressSync(f.readFileSync(new URL('e',import.meta.url)))+'')(f);
