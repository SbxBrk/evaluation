
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = {};
FuzzerInjectionPoint(2);
v2[Symbol.toPrimitive] = Symbol;
FuzzerInjectionPoint(3);
try { new Date(v2, -4096); } catch (e) {}
FuzzerInjectionPoint(4);