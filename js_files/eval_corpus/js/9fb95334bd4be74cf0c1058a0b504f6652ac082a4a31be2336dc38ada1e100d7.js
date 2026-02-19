
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.Intl;
FuzzerInjectionPoint(2);
const v2 = v1.DurationFormat;
FuzzerInjectionPoint(3);
const v3 = new v2();
FuzzerInjectionPoint(4);
const v4 = v1.v8BreakIterator(v3, v3, this, this, v3);
FuzzerInjectionPoint(5);
v4.adoptText(v3, v4, v4, v2, v1);
FuzzerInjectionPoint(6);
v4.resolvedOptions();
FuzzerInjectionPoint(7);