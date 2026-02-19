
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.Intl;
FuzzerInjectionPoint(2);
const v4 = v2.v8BreakIterator(this, this, v2, 141).resolvedOptions;
FuzzerInjectionPoint(3);
try { v4.call(141); } catch (e) {}
FuzzerInjectionPoint(4);