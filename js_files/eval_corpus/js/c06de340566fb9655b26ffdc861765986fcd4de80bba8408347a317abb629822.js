
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = ({ 105: 4085n })[105].constructor;
FuzzerInjectionPoint(2);
try { v5.asUintN(16, WeakSet); } catch (e) {}
FuzzerInjectionPoint(3);