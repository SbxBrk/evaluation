
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = %WasmStruct();

const v2 = Int16Array !== v1;

let v3 = 0;

v3--;

const t3 = d8.test.FastCAPI;

const v8 = new t3();

v8.clamp_compare_u64(v2, v3);