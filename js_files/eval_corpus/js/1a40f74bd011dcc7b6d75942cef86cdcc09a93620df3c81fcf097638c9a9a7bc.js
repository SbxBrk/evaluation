
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ["toString","number"];
FuzzerInjectionPoint(2);
const t1 = this.Intl.RelativeTimeFormat;
FuzzerInjectionPoint(3);
new t1(v2);
FuzzerInjectionPoint(4);