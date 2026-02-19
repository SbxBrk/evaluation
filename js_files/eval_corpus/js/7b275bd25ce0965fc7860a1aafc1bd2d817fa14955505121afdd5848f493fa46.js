
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Int32Array[2] = 7;
FuzzerInjectionPoint(2);
const v5 = constructor(Int32Array, 7, 7).Intl.PluralRules;
FuzzerInjectionPoint(3);
try { new v5(Int32Array); } catch (e) {}
FuzzerInjectionPoint(4);