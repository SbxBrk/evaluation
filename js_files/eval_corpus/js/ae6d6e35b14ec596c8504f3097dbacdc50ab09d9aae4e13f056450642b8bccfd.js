
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = this.Intl.RelativeTimeFormat;
FuzzerInjectionPoint(2);
const v4 = new v3();
FuzzerInjectionPoint(3);
new v3(Int32Array, v4.resolvedOptions());
FuzzerInjectionPoint(4);