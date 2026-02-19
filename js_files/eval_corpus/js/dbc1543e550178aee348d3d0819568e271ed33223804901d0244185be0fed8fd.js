
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor(constructor, constructor, constructor, constructor);
FuzzerInjectionPoint(2);
const v2 = v1.Intl;
FuzzerInjectionPoint(3);
v2.v8BreakIterator(v1, v1, constructor, v1, v2).first();
FuzzerInjectionPoint(4);
const t2 = v2.RelativeTimeFormat;
FuzzerInjectionPoint(5);
const v6 = new t2();
FuzzerInjectionPoint(6);
try { v6.formatToParts(v1, v6); } catch (e) {}
FuzzerInjectionPoint(7);