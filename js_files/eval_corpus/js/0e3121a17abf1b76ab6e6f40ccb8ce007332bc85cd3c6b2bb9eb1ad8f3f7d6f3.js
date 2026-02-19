
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [Float64Array];
FuzzerInjectionPoint(2);
const v5 = this.Intl.DisplayNames;
FuzzerInjectionPoint(3);
try { new v5(v2, 1024); } catch (e) {}
FuzzerInjectionPoint(4);