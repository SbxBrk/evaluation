
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = undefined;

v0--;

const t1 = d8.test.FastCAPI;

const v5 = new t1();

v5.clamp_compare_i64(v5, v0);