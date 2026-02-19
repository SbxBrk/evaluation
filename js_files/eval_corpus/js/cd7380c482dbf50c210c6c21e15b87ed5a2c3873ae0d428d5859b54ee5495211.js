
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = d8.test;

const t1 = v2.FastCAPI;

const v4 = new t1();

v4.add_all_sequence(1000, v2, 1000);