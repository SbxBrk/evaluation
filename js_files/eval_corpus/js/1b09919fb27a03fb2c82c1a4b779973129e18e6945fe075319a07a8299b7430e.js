
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new SharedArrayBuffer(2018);
FuzzerInjectionPoint(2);
const v5 = new Uint16Array(v3);
FuzzerInjectionPoint(3);
v5.constructor = Uint8ClampedArray;
FuzzerInjectionPoint(4);
v5.slice();
FuzzerInjectionPoint(5);