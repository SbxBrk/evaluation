
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1333399449];
FuzzerInjectionPoint(2);
const v1 = { __proto__: v0 };
FuzzerInjectionPoint(3);
v1.length = v1;
FuzzerInjectionPoint(4);
try { v1.pop(v1, v1, v0, v0); } catch (e) {}
FuzzerInjectionPoint(5);