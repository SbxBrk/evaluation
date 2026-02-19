
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = ("undefined").constructor.fromCodePoint(64, 1000000.0);
FuzzerInjectionPoint(2);
const v6 = v4.split.constructor;
FuzzerInjectionPoint(3);
try { v6(v4); } catch (e) {}
FuzzerInjectionPoint(4);