
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = `source${-4294967296}isExtensible`;
FuzzerInjectionPoint(2);
const v4 = this.Intl.DisplayNames;
FuzzerInjectionPoint(3);
try { v4.supportedLocalesOf(v1); } catch (e) {}
FuzzerInjectionPoint(4);