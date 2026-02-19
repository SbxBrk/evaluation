
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor(constructor, constructor, constructor, constructor).Intl.NumberFormat();
FuzzerInjectionPoint(2);
const v6 = new Proxy(v3, {});
FuzzerInjectionPoint(3);
try { v6.resolvedOptions(); } catch (e) {}
FuzzerInjectionPoint(4);