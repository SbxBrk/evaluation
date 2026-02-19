
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = %WasmStruct();

const v2 = Int16Array !== v1;

const t1 = d8.test.FastCAPI;

const v6 = new t1();

v6.clamp_compare_u64(v2);