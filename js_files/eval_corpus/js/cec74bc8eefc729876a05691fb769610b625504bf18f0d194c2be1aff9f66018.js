
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(1730);
FuzzerInjectionPoint(2);
const v5 = this.Intl.v8BreakIterator();
FuzzerInjectionPoint(3);
try { v5.constructor(v2); } catch (e) {}
FuzzerInjectionPoint(4);