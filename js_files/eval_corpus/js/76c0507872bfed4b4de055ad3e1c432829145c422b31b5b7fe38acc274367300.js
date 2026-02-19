
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = d8.test;

const t1 = v2.FastCAPI;

const v4 = new t1();

v4.clamp_compare_i32(v4.enforce_range_compare_u32(v2, v4, v4), 207, 207);