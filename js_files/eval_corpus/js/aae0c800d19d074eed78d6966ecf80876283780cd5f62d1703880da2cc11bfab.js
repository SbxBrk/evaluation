
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4294967296,1000,-4294967295,-128,-43931,-1064858258,-1380345228];
FuzzerInjectionPoint(2);
try { new BigUint64Array(v0); } catch (e) {}
FuzzerInjectionPoint(3);