
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v3 = 21;
FuzzerInjectionPoint(2);
v3--;
FuzzerInjectionPoint(3);
const v5 = new SharedArrayBuffer(v3);
FuzzerInjectionPoint(4);
const v6 = new Uint32Array(v5);
FuzzerInjectionPoint(5);
v6.constructor = Uint8Array;
FuzzerInjectionPoint(6);
v6.slice();
FuzzerInjectionPoint(7);