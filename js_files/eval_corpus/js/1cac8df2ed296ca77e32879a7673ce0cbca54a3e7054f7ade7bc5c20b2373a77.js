
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigUint64Array();
FuzzerInjectionPoint(2);
const v2 = v1.buffer;
FuzzerInjectionPoint(3);
const v5 = new Proxy(v2, {});
FuzzerInjectionPoint(4);
try { v5.transferToFixedLength(); } catch (e) {}
FuzzerInjectionPoint(5);