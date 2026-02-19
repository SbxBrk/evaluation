
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(Uint32Array);
FuzzerInjectionPoint(2);
v2.constructor = Uint8ClampedArray;
FuzzerInjectionPoint(3);
v2.slice();
FuzzerInjectionPoint(4);