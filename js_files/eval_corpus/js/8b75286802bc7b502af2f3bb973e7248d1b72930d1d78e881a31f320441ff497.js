
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.Intl;
FuzzerInjectionPoint(2);
const v3 = v2.DisplayNames;
FuzzerInjectionPoint(3);
try { new v3(v2, 2831); } catch (e) {}
FuzzerInjectionPoint(4);