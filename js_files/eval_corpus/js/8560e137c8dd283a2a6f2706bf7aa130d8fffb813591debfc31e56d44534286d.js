
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = d8.test.FastCAPI;

const v5 = new t0();

try { v5.sum_uint64_as_bigint(256n, -4294967295); } catch (e) {}