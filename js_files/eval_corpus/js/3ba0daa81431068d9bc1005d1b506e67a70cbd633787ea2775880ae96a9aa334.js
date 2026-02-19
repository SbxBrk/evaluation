
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 41;
FuzzerInjectionPoint(2);
v1--;
FuzzerInjectionPoint(3);
const v3 = new SharedArrayBuffer(v1);
FuzzerInjectionPoint(4);
const v5 = new Uint32Array(v3);
FuzzerInjectionPoint(5);
v5[8] = v5;
FuzzerInjectionPoint(6);