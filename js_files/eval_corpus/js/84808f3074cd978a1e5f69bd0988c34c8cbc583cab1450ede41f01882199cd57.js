
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = d8.test;

const t1 = v1.FastCAPI;

const v3 = new t1();

const v4 = v3.clamp_compare_i64();

const t3 = v1.FastCAPI;

const v6 = new t3();

try { v6.add_all_uint64_typed_array(v4); } catch (e) {}