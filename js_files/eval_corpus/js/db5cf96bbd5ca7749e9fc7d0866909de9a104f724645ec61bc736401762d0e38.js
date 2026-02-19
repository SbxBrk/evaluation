
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = constructor(constructor, "bigint").performance.measure;
FuzzerInjectionPoint(2);
v5.startTime = 6;
FuzzerInjectionPoint(3);
try { v5("bigint", v5, 6); } catch (e) {}
FuzzerInjectionPoint(4);