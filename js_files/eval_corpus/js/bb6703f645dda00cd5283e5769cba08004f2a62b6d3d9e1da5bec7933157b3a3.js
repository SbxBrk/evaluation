
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.Float16Array;

const v5 = new SharedArrayBuffer(3936);

const v6 = new Uint8Array(v5);

new v1(v6);