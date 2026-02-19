
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.Intl;
FuzzerInjectionPoint(2);
const v2 = v1.v8BreakIterator();
FuzzerInjectionPoint(3);
v2.current();
FuzzerInjectionPoint(4);
v2.current(v1, this, v1);
FuzzerInjectionPoint(5);