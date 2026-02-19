
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(284402.46169730555);

const t1 = d8.test.FastCAPI;

const v6 = new t1();

v6.add_all_uint64_typed_array(v2);