
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Int8Array.nanoseconds = 0.0793624049069418;
FuzzerInjectionPoint(2);
const v5 = constructor(Int8Array, constructor, 0.0793624049069418).Intl.DurationFormat;
FuzzerInjectionPoint(3);
const v6 = new v5(v5, v5, v5, v5, v5);
FuzzerInjectionPoint(4);
try { v6.formatToParts(Int8Array); } catch (e) {}
FuzzerInjectionPoint(5);