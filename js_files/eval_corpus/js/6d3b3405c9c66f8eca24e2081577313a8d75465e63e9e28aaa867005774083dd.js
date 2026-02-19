
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [5,-296254674,-1073741824,-65536];
FuzzerInjectionPoint(2);
const v1 = { __proto__: v0 };
FuzzerInjectionPoint(3);
try { v1.flatMap(Worker); } catch (e) {}
FuzzerInjectionPoint(4);