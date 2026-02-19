
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1440558614;
FuzzerInjectionPoint(2);
v0 *= v0;
FuzzerInjectionPoint(3);
const v5 = new SharedArrayBuffer(257, { maxByteLength: 257 });
FuzzerInjectionPoint(4);
const v7 = new Int32Array(v5);
FuzzerInjectionPoint(5);
v7[58] = v0;
FuzzerInjectionPoint(6);