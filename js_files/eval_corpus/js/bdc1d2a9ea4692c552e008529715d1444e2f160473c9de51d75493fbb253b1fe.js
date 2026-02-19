
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(128);

const v4 = v2["sort"]();

const v7 = this.Float16Array;

const v11 = new SharedArrayBuffer(491, { maxByteLength: 3721665499 });

const v12 = new v7(v11);

v12.set(v4);