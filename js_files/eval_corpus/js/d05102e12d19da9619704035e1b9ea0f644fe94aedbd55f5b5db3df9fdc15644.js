
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor().Intl.DurationFormat;
FuzzerInjectionPoint(2);
v4.supportedLocalesOf(957541.3470502344);
FuzzerInjectionPoint(3);
const v6 = new v4();
FuzzerInjectionPoint(4);
const v7 = v6.formatToParts;
FuzzerInjectionPoint(5);
try { v7(); } catch (e) {}
FuzzerInjectionPoint(6);