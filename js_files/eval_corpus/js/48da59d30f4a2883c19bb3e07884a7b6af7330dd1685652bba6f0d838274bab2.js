
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(2938, { maxByteLength: 1179478500 });

const v6 = new Uint8Array(v4);

const t2 = this.Float16Array;

new t2(v6);