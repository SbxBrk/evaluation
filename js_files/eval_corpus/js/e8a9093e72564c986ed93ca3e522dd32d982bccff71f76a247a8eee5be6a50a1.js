
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(120);
FuzzerInjectionPoint(2);
try { ("function").toLocaleUpperCase(v2); } catch (e) {}
FuzzerInjectionPoint(3);