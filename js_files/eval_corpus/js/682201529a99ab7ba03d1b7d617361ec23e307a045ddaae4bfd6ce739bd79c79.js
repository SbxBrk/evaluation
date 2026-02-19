
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = ("63515").padEnd("63515");
FuzzerInjectionPoint(2);
const v4 = new BigInt64Array();
FuzzerInjectionPoint(3);
try { v4.with(11, v3); } catch (e) {}
FuzzerInjectionPoint(4);