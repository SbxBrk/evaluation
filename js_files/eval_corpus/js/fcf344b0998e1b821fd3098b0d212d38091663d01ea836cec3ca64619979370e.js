
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = d8.test;

const t1 = v1.LeafInterfaceType;

const v3 = new t1();

const t3 = v1.FastCAPI;

const v5 = new t3();

v5.is_fast_c_api_object(v3);