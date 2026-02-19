
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 0;
FuzzerInjectionPoint(2);
v1++;
FuzzerInjectionPoint(3);
const v4 = new SharedArrayBuffer(7);
FuzzerInjectionPoint(4);
const v6 = new Int8Array(v4, v1);
FuzzerInjectionPoint(5);
v6.set(v6);
FuzzerInjectionPoint(6);