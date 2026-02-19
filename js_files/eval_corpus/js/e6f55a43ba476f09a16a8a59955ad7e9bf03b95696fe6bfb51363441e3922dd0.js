
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [3,268435456,4294967295,165133314,-35389,65536,0,14];
FuzzerInjectionPoint(2);
const t1 = constructor(constructor, v1, v1, constructor).Intl.NumberFormat;
FuzzerInjectionPoint(3);
const v6 = t1();
FuzzerInjectionPoint(4);
try { v6.formatRange(v1, "0OdQ7"); } catch (e) {}
FuzzerInjectionPoint(5);