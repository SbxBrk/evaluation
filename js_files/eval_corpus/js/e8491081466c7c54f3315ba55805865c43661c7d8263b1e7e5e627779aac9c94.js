
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(512);
FuzzerInjectionPoint(2);
const v4 = this.Intl;
FuzzerInjectionPoint(3);
let v5;
FuzzerInjectionPoint(4);
try { v5 = v4.getCanonicalLocales(v2); } catch (e) {}
FuzzerInjectionPoint(5);
v4.v8BreakIterator(512, BigUint64Array, v4, BigUint64Array, v2).current(v5, BigUint64Array);
FuzzerInjectionPoint(6);