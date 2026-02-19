
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(null, Int8Array, Int8Array);
FuzzerInjectionPoint(2);
const v4 = v2.join(null).lastIndexOf;
FuzzerInjectionPoint(3);
try { v4.call(null); } catch (e) {}
FuzzerInjectionPoint(4);