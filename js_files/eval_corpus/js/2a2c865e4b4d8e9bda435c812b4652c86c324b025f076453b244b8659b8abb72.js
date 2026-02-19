
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Int8Array.seconds = 316312341n;
FuzzerInjectionPoint(2);
const v5 = constructor(316312341n, constructor, 316312341n, 316312341n, constructor).Intl.DurationFormat;
FuzzerInjectionPoint(3);
const v6 = new v5(316312341n, v5);
FuzzerInjectionPoint(4);
try { v6.formatToParts(Int8Array); } catch (e) {}
FuzzerInjectionPoint(5);