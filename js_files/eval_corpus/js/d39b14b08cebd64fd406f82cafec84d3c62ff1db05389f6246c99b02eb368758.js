
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};

const v2 = d8.test;

const t2 = v2.FastCAPI;

const v4 = new t2();

v4.enforce_range_compare_i32(v0, v2);