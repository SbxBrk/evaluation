
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = d8.test;

const t1 = v1.FastCAPI;

const v3 = new t1();

try { v3.sum_uint64_as_number(d8, v3, v1); } catch (e) {}