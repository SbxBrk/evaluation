
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
const t1 = constructor(v0).Intl.DateTimeFormat;
FuzzerInjectionPoint(3);
const v5 = t1(constructor);
FuzzerInjectionPoint(4);
try { v5.formatToParts(v0); } catch (e) {}
FuzzerInjectionPoint(5);