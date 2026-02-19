
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
const v3 = new Proxy(v1, v1);
FuzzerInjectionPoint(3);
v3.isExtensible = Int32Array;
FuzzerInjectionPoint(4);
try { Object.isSealed(v3); } catch (e) {}
FuzzerInjectionPoint(5);