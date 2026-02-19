
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Math[Symbol.toPrimitive] = eval;
FuzzerInjectionPoint(2);
try { Math.tan(Math); } catch (e) {}
FuzzerInjectionPoint(3);