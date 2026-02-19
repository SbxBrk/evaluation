
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor(constructor, constructor, 1000).Intl;
FuzzerInjectionPoint(2);
const t1 = v3.RelativeTimeFormat;
FuzzerInjectionPoint(3);
const v5 = new t1(v3);
FuzzerInjectionPoint(4);
const v6 = v5.resolvedOptions;
FuzzerInjectionPoint(5);
try { v6.call(1000); } catch (e) {}
FuzzerInjectionPoint(6);