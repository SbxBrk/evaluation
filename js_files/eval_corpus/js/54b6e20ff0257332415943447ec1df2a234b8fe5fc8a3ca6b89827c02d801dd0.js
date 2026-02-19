
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [3,-1024,57732,-62153,-1,46170,-1024,410149325,-1022977672];

const v5 = new SharedArrayBuffer(1583, { maxByteLength: 1073741824 });

const v7 = new Float64Array(v5);

v7.set(v0);

const t3 = this.Float16Array;

const v12 = new t3(v5);

const v13 = new Uint8ClampedArray(v5);

v13.set(v12);