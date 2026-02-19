
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Int8Array.prototype;
FuzzerInjectionPoint(2);
const v4 = this.Intl.v8BreakIterator();
FuzzerInjectionPoint(3);
try { v4.adoptText(v1); } catch (e) {}
FuzzerInjectionPoint(4);