
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigInt64Array();
FuzzerInjectionPoint(2);
const v4 = new Proxy(v1, {});
FuzzerInjectionPoint(3);
const v6 = ({ a: v4 }).a;
FuzzerInjectionPoint(4);
try { v6.buffer(); } catch (e) {}
FuzzerInjectionPoint(5);