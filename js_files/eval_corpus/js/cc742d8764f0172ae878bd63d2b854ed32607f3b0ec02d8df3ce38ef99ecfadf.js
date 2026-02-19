
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 2;
FuzzerInjectionPoint(2);
v1--;
FuzzerInjectionPoint(3);
const v5 = new SharedArrayBuffer(41);
FuzzerInjectionPoint(4);
const v7 = new Uint32Array(v5, Int16Array, v1);
FuzzerInjectionPoint(5);
v7.reverse();
FuzzerInjectionPoint(6);