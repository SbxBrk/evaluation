
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = -1.0;

v1++;

const t1 = d8.test.FastCAPI;

const v7 = new t1();

v7.clamp_compare_u32(true, v1, 512);