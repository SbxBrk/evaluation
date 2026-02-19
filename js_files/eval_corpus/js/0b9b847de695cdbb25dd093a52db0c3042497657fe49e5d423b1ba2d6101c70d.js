
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor(constructor).Intl.DurationFormat;
FuzzerInjectionPoint(2);
v4.hours = 4294967296n;
FuzzerInjectionPoint(3);
const v5 = new v4();
FuzzerInjectionPoint(4);
try { v5.format(v4); } catch (e) {}
FuzzerInjectionPoint(5);