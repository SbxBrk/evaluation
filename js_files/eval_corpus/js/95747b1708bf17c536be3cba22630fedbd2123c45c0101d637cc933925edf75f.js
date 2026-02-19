
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 9;
FuzzerInjectionPoint(2);
v1++;
FuzzerInjectionPoint(3);
const v3 = new SharedArrayBuffer(v1);
FuzzerInjectionPoint(4);
const v5 = new Int8Array(v3);
FuzzerInjectionPoint(5);
new Uint8Array(v5);
FuzzerInjectionPoint(6);