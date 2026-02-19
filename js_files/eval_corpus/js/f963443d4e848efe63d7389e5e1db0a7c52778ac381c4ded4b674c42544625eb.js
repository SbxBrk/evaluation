
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = this;

v1 %= Map;

const t1 = d8.test.FastCAPI;

const v5 = new t1();

v5.clamp_compare_i32(v1, v5, v1);