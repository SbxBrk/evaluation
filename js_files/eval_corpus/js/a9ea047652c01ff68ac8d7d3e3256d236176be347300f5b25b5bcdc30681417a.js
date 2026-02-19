
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Proxy(Int16Array, {});
FuzzerInjectionPoint(2);
const v4 = { __proto__: v3 };
FuzzerInjectionPoint(3);
try { v4.from(); } catch (e) {}
FuzzerInjectionPoint(4);