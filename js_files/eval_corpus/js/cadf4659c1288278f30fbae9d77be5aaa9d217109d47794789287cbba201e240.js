
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Math.ceil();
FuzzerInjectionPoint(2);
const v4 = new Uint8ClampedArray(512);
FuzzerInjectionPoint(3);
v4.lastIndexOf(v2);
FuzzerInjectionPoint(4);