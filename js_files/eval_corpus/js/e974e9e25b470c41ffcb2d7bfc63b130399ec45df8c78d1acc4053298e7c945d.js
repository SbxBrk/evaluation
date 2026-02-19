
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor(constructor, "8", "8", "8").Intl;
FuzzerInjectionPoint(2);
const v4 = v3.NumberFormat;
FuzzerInjectionPoint(3);
const v5 = v4(v4, v3, "8");
FuzzerInjectionPoint(4);
try { v5.formatRange("8", v5); } catch (e) {}
FuzzerInjectionPoint(5);