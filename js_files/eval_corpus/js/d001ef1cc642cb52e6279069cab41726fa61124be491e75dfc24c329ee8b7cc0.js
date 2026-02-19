
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint16Array(Uint16Array, Uint16Array);
FuzzerInjectionPoint(2);
const v2 = v1.byteOffset;
FuzzerInjectionPoint(3);
Array(122).fill(v2);
FuzzerInjectionPoint(4);