
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ["isSealed","string"];
FuzzerInjectionPoint(2);
const v5 = this.Intl.DisplayNames;
FuzzerInjectionPoint(3);
try { new v5(v2); } catch (e) {}
FuzzerInjectionPoint(4);