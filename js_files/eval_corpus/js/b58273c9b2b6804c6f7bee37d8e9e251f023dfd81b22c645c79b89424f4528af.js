
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(4096);

v2.join(v2);

const t1 = d8.test.FastCAPI;

const v7 = new t1();

try { v7.add_all_uint64_typed_array(); } catch (e) {}

v7.enforce_range_compare_u64();