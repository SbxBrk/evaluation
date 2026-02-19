
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.Float16Array;

let v3 = 237;

v3--;

const v5 = new ArrayBuffer(v3);

const v7 = new Uint32Array(v5);

const v8 = new v1(v5);

v8.set(v7);