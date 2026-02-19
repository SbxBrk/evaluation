
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array();

v2[103] = -0.0;

const v6 = this.Float16Array;

const v10 = new SharedArrayBuffer(491, { maxByteLength: 3721665499 });

const v11 = new v6(v10);

v11.set(v2);