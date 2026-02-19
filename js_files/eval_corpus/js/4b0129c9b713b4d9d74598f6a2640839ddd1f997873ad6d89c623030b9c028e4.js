
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.Intl.v8BreakIterator();
FuzzerInjectionPoint(2);
v2.adoptText();
FuzzerInjectionPoint(3);
v2.resolvedOptions(this);
FuzzerInjectionPoint(4);