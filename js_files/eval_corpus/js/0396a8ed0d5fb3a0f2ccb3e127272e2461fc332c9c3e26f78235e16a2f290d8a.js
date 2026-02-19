
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Array.type = /^y(?:ab){4,7}/ud;
FuzzerInjectionPoint(2);
const v6 = constructor().Intl.v8BreakIterator;
FuzzerInjectionPoint(3);
try { v6(-2, Array); } catch (e) {}
FuzzerInjectionPoint(4);