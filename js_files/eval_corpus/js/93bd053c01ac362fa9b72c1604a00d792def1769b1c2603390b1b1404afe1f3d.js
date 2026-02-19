
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [([220977.31185610103,-Infinity]).toLocaleString()];
FuzzerInjectionPoint(2);
try { new BigUint64Array(v2); } catch (e) {}
FuzzerInjectionPoint(3);