
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint32Array();

const t1 = d8.test.FastCAPI;

const v5 = new t1();

v5.add_all_uint64_typed_array(v1);