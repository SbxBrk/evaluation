
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Int8Array.milliseconds = Infinity;
FuzzerInjectionPoint(2);
const t1 = constructor(constructor, Infinity).Intl.DurationFormat;
FuzzerInjectionPoint(3);
const v6 = new t1(Int8Array);
FuzzerInjectionPoint(4);
try { v6.formatToParts(Int8Array); } catch (e) {}
FuzzerInjectionPoint(5);