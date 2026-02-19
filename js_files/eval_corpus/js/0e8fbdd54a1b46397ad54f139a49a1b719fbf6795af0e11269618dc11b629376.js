
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = 257;
FuzzerInjectionPoint(2);
v2--;
FuzzerInjectionPoint(3);
const v4 = new ArrayBuffer(v2);
FuzzerInjectionPoint(4);
const v5 = new Int8Array(v4);
FuzzerInjectionPoint(5);
const v7 = new Float64Array(v4);
FuzzerInjectionPoint(6);
v5.set(v7);
FuzzerInjectionPoint(7);