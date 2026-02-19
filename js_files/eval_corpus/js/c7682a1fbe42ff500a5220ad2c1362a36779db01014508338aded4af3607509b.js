
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-268435456,-1,6];
FuzzerInjectionPoint(2);
const v3 = constructor();
FuzzerInjectionPoint(3);
v3.years = v0;
FuzzerInjectionPoint(4);
const v5 = v3.Intl.DurationFormat;
FuzzerInjectionPoint(5);
try { new v5(4.0, v3); } catch (e) {}
FuzzerInjectionPoint(6);