
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 4 >>> 4;
FuzzerInjectionPoint(2);
const v4 = new Int16Array(193);
FuzzerInjectionPoint(3);
v4.includes(v1);
FuzzerInjectionPoint(4);