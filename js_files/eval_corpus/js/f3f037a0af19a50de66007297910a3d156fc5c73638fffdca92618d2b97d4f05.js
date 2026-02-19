
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = 255 == 58449n;
FuzzerInjectionPoint(2);
const v5 = constructor(58449n, v2, constructor).performance;
FuzzerInjectionPoint(3);
v5.detailed = v2;
FuzzerInjectionPoint(4);
v5.measureMemory(v5);
FuzzerInjectionPoint(5);