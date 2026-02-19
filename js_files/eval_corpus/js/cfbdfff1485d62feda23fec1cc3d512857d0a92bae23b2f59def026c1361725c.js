
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = d8.test.FastCAPI;

const v5 = new t0();

v5.sum_uint64_as_number(129, 2.2250738585072014e-308);