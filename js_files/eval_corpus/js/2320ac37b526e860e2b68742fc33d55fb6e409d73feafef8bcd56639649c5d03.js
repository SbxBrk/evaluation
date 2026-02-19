
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.Intl.RelativeTimeFormat;
FuzzerInjectionPoint(2);
const v3 = new v2(v2, v2);
FuzzerInjectionPoint(3);
const v4 = v3.resolvedOptions();
FuzzerInjectionPoint(4);
const v8 = constructor().Intl.DisplayNames;
FuzzerInjectionPoint(5);
try { new v8(v8, v4); } catch (e) {}
FuzzerInjectionPoint(6);