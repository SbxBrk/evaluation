
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(2880);
FuzzerInjectionPoint(2);
const v5 = new SharedArrayBuffer(491);
FuzzerInjectionPoint(3);
const v7 = new Uint8ClampedArray(v5);
FuzzerInjectionPoint(4);
v2.set(v7);
FuzzerInjectionPoint(5);