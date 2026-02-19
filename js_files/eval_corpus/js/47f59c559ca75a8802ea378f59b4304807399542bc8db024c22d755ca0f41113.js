
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int16Array(Int16Array);
FuzzerInjectionPoint(2);
const v3 = %WasmArray();
FuzzerInjectionPoint(3);
try { v1.fill(-0.26840311542450834, v3); } catch (e) {}
FuzzerInjectionPoint(4);