
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-Infinity];
FuzzerInjectionPoint(2);
const v2 = new Date();
FuzzerInjectionPoint(3);
Date[v2];
FuzzerInjectionPoint(4);
Math.clz32(v0);
FuzzerInjectionPoint(5);