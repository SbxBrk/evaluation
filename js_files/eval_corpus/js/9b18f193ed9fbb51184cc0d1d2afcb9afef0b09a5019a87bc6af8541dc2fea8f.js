
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = d8.test;

const v2 = v1.FastCAPI;

const v3 = v2.prototype;

try { v3.test_wasm_memory(v3, v2, v3, v1); } catch (e) {}