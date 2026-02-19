
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(256);
FuzzerInjectionPoint(2);
const v3 = [];
FuzzerInjectionPoint(3);
const t2 = constructor(v3, Uint32Array, v3).Intl.NumberFormat;
FuzzerInjectionPoint(4);
t2().formatRange(v3, -1.7976931348623157e+308).localeCompare(v2);
FuzzerInjectionPoint(5);