
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = d8.test;

v2.installConditionalFeatures(v2, 162, v2, 162, d8);

const t1 = v2.FastCAPI;

const v5 = new t1();

v5.clamp_compare_i32(162);