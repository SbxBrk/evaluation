
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = d8.test;

const t1 = v2.LeafInterfaceType;

new t1();

const t3 = v2.FastCAPI;

const v6 = new t3();

v6.enforce_range_compare_i64(undefined);