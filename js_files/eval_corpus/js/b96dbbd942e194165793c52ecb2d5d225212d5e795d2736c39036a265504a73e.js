
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor().Intl;
FuzzerInjectionPoint(2);
const v3 = v2.NumberFormat();
FuzzerInjectionPoint(3);
const v4 = {};
FuzzerInjectionPoint(4);
v4.getPrototypeOf = v4;
FuzzerInjectionPoint(5);
const v6 = new Proxy(v3, v4);
FuzzerInjectionPoint(6);
try { v6.resolvedOptions(v2, constructor, v6, v3, v6); } catch (e) {}
FuzzerInjectionPoint(7);