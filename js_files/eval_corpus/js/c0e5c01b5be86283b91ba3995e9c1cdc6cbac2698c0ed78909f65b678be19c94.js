
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array();
FuzzerInjectionPoint(2);
const v3 = { __proto__: v2 };
FuzzerInjectionPoint(3);
try { v3.some("3zg"); } catch (e) {}
FuzzerInjectionPoint(4);