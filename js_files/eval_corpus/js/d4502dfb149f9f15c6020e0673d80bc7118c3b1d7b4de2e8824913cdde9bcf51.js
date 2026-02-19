
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /(?:a?)*/mdvgy;
FuzzerInjectionPoint(2);
const v4 = new Proxy(v1, {});
FuzzerInjectionPoint(3);
const v5 = v4.constructor;
FuzzerInjectionPoint(4);
try { v5(-1000000000.0, v4); } catch (e) {}
FuzzerInjectionPoint(5);