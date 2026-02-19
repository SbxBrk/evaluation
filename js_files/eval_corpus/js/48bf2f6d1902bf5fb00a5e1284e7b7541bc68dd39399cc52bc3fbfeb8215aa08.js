
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Int16Array.months = -54829;
FuzzerInjectionPoint(2);
const t1 = this.Intl.DurationFormat;
FuzzerInjectionPoint(3);
const v5 = new t1();
FuzzerInjectionPoint(4);
v5.formatToParts(Int16Array);
FuzzerInjectionPoint(5);