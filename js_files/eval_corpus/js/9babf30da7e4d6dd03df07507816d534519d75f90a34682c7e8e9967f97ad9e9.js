
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = d8.test;

const v2 = v1.LeafInterfaceType;

new v2(v1, d8, v1, v1, v2);

const v4 = v1.FastCAPI;

const v5 = v4.length;

const v6 = new v4();

v6.enforce_range_compare_u64(v5);