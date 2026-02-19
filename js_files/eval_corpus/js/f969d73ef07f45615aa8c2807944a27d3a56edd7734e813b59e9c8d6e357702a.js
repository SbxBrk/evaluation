
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.Intl;
FuzzerInjectionPoint(2);
v2.v8BreakIterator(this, "for", v2, v2, v2).adoptText("for");
FuzzerInjectionPoint(3);