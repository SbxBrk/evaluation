
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = d8.test.FastCAPI;

const v4 = new v3();

v4.clamp_compare_u64(v3, Int16Array, Int16Array);