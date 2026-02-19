
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = d8.test;

try { v1.FastCAPI(v1, v1, v1, v1); } catch (e) {}

const t2 = v1.FastCAPI;

const v4 = new t2();

v4.add_32bit_int(v4);