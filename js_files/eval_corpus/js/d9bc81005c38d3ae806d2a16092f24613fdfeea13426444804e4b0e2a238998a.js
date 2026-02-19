
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /W/dsgi;
FuzzerInjectionPoint(2);
const v1 = { __proto__: v0 };
FuzzerInjectionPoint(3);
const v3 = v1.constructor.$_;
FuzzerInjectionPoint(4);
try { v3.replace(v1); } catch (e) {}
FuzzerInjectionPoint(5);