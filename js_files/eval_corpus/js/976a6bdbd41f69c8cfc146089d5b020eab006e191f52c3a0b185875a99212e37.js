
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 3122 >>> 3122;
FuzzerInjectionPoint(2);
const v3 = new Uint8ClampedArray(3122);
FuzzerInjectionPoint(3);
v3.lastIndexOf(v1);
FuzzerInjectionPoint(4);