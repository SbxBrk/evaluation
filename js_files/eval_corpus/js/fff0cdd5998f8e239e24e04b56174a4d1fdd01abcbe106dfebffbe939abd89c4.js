
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1073741824,-536870912];
FuzzerInjectionPoint(2);
const v3 = this.Intl.v8BreakIterator();
FuzzerInjectionPoint(3);
v3.adoptText(v0);
FuzzerInjectionPoint(4);
v3.next(v0);
FuzzerInjectionPoint(5);
v3.breakType();
FuzzerInjectionPoint(6);