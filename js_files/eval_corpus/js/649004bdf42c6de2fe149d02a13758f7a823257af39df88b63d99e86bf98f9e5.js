
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(2);

const t1 = d8.test.FastCAPI;

const v6 = new t1();

v6.add_all_sequence(v2);