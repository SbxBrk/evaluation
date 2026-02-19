
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.Intl;
FuzzerInjectionPoint(2);
const v2 = v1.v8BreakIterator(this, v1);
FuzzerInjectionPoint(3);
v2.next(this);
FuzzerInjectionPoint(4);
v2.next();
FuzzerInjectionPoint(5);