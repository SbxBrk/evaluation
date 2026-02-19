
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor();
FuzzerInjectionPoint(2);
const v3 = v1.Intl.NumberFormat;
FuzzerInjectionPoint(3);
const v5 = v3(v3, constructor, constructor, constructor, v3).constructor();
FuzzerInjectionPoint(4);
try { v5.constructor(v1); } catch (e) {}
FuzzerInjectionPoint(5);