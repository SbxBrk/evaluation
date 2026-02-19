
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new SharedArrayBuffer(1205);
FuzzerInjectionPoint(2);
const v5 = new Int8Array(v3);
FuzzerInjectionPoint(3);
v5.constructor = Uint8ClampedArray;
FuzzerInjectionPoint(4);
v5.slice();
FuzzerInjectionPoint(5);