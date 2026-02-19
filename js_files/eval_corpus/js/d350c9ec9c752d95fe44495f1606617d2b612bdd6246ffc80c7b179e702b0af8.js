
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 2804 >>> 2804;
FuzzerInjectionPoint(2);
const v3 = new Int32Array(2804);
FuzzerInjectionPoint(3);
v3.indexOf(v1);
FuzzerInjectionPoint(4);