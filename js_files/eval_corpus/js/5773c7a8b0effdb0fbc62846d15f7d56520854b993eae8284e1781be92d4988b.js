
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Proxy(Int32Array, {});
FuzzerInjectionPoint(2);
const v5 = new Float64Array();
FuzzerInjectionPoint(3);
v3[12] = 12;
FuzzerInjectionPoint(4);
try { v5.with(12, v3); } catch (e) {}
FuzzerInjectionPoint(5);