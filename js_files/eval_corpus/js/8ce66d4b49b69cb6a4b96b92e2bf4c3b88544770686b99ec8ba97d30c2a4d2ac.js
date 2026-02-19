
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor(constructor, Symbol, constructor, constructor, Symbol).Intl;
FuzzerInjectionPoint(2);
const t1 = v3.NumberFormat;
FuzzerInjectionPoint(3);
const v5 = t1();
FuzzerInjectionPoint(4);
v5.valueOf = Symbol;
FuzzerInjectionPoint(5);
try { v5.formatRange(v5, v3); } catch (e) {}
FuzzerInjectionPoint(6);