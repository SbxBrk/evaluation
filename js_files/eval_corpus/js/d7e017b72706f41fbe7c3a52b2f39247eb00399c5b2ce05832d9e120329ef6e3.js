
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v3 = new Int16Array(4);
FuzzerInjectionPoint(3);
const v4 = v3.join(v0);
FuzzerInjectionPoint(4);
const t2 = this.Intl.NumberFormat;
FuzzerInjectionPoint(5);
t2().formatRangeToParts(4, v4);
FuzzerInjectionPoint(6);