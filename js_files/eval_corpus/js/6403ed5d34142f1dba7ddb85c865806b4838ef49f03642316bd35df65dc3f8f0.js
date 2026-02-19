
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor(64, constructor, constructor, 64, constructor);
FuzzerInjectionPoint(2);
const v3 = v2.Intl;
FuzzerInjectionPoint(3);
const v4 = v3.DurationFormat;
FuzzerInjectionPoint(4);
const v5 = new v4(v3, v4, v4, v2);
FuzzerInjectionPoint(5);
const v6 = v5.resolvedOptions;
FuzzerInjectionPoint(6);
try { v6.call(64); } catch (e) {}
FuzzerInjectionPoint(7);