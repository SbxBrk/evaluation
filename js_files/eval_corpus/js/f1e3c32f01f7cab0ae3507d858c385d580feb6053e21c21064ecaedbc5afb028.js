
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = %WasmArray();
FuzzerInjectionPoint(2);
try { Reflect.defineProperty(v1, undefined, v1); } catch (e) {}
FuzzerInjectionPoint(3);