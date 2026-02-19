
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Int8Array.minutes = -65535n;
FuzzerInjectionPoint(2);
const t1 = constructor(Int8Array, constructor, constructor, Int8Array, Int8Array).Intl.DurationFormat;
FuzzerInjectionPoint(3);
const v6 = new t1();
FuzzerInjectionPoint(4);
try { v6.formatToParts(Int8Array); } catch (e) {}
FuzzerInjectionPoint(5);