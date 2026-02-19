
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Date();
FuzzerInjectionPoint(2);
const v5 = constructor().Intl.DurationFormat;
FuzzerInjectionPoint(3);
v5.years = v1;
FuzzerInjectionPoint(4);
const v6 = new v5();
FuzzerInjectionPoint(5);
try { v6.format(v5); } catch (e) {}
FuzzerInjectionPoint(6);