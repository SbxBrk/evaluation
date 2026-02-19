
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 257;
FuzzerInjectionPoint(2);
v1--;
FuzzerInjectionPoint(3);
const v3 = new ArrayBuffer(v1);
FuzzerInjectionPoint(4);
const v5 = new Int32Array(v3);
FuzzerInjectionPoint(5);
const v7 = new Int16Array(v3);
FuzzerInjectionPoint(6);
v7.set(v5);
FuzzerInjectionPoint(7);