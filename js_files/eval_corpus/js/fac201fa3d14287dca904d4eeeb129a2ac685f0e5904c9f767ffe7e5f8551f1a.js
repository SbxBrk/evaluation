
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v3 = 11;
FuzzerInjectionPoint(2);
v3++;
FuzzerInjectionPoint(3);
const v5 = new SharedArrayBuffer(v3);
FuzzerInjectionPoint(4);
const v7 = new Float32Array(v5, 4.0);
FuzzerInjectionPoint(5);
const v8 = new Uint32Array(v5);
FuzzerInjectionPoint(6);
v8.set(v7);
FuzzerInjectionPoint(7);