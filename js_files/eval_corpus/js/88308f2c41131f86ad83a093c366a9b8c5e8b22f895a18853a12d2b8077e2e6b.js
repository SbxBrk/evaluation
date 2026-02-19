
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(161);
FuzzerInjectionPoint(2);
const v3 = v2.__proto__;
FuzzerInjectionPoint(3);
try { v2.toLocaleString(v3); } catch (e) {}
FuzzerInjectionPoint(4);