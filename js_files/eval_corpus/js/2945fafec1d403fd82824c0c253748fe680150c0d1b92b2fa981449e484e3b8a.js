
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 7;
FuzzerInjectionPoint(2);
v0 **= v0;
FuzzerInjectionPoint(3);
const v2 = new SharedArrayBuffer(v0);
FuzzerInjectionPoint(4);
const v4 = new Int8Array(v2);
FuzzerInjectionPoint(5);
v4.sort();
FuzzerInjectionPoint(6);