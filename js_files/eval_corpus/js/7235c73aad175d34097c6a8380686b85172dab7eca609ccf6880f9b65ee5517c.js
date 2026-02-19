
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor(-14, -14).Error;
FuzzerInjectionPoint(2);
v3.stackTraceLimit = -14;
FuzzerInjectionPoint(3);
v3(v3, constructor, -14);
FuzzerInjectionPoint(4);