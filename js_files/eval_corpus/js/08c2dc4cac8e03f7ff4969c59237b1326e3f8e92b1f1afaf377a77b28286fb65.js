
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.Intl;
FuzzerInjectionPoint(2);
const v3 = v2.NumberFormat;
FuzzerInjectionPoint(3);
v3(v3, v2, this, 588988.2935303382, v3).formatToParts(588988.2935303382);
FuzzerInjectionPoint(4);
v2.v8BreakIterator().adoptText();
FuzzerInjectionPoint(5);