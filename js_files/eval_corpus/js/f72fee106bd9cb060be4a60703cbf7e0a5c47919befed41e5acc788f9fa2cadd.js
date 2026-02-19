
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = d8.test.FastCAPI;

const v3 = new v2();

v3.clamp_compare_u64(v2);