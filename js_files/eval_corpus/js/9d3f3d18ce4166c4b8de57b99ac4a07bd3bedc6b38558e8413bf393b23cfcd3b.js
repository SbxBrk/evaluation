
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
BigInt64Array.raw = BigInt64Array.prototype;
FuzzerInjectionPoint(2);
const v3 = ("a").constructor;
FuzzerInjectionPoint(3);
try { v3.raw(BigInt64Array); } catch (e) {}
FuzzerInjectionPoint(4);