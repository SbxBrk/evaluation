
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakMap();
FuzzerInjectionPoint(2);
v1.toString = WeakMap;
FuzzerInjectionPoint(3);
const v4 = new Proxy(v1, {});
FuzzerInjectionPoint(4);
try { v4.has(); } catch (e) {}
FuzzerInjectionPoint(5);