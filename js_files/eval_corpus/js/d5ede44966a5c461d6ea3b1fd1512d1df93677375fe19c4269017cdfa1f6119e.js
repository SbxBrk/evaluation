
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Int8Array.milliseconds = 1.714802208464774e+308;
FuzzerInjectionPoint(2);
const t1 = constructor().Intl.DurationFormat;
FuzzerInjectionPoint(3);
const v6 = new t1();
FuzzerInjectionPoint(4);
try { v6.formatToParts(Int8Array); } catch (e) {}
FuzzerInjectionPoint(5);