
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = d8.test.FastCAPI;

const v5 = new t0();

try { v5.sum_int64_as_number(8.978588202055178, -1.2572637689586516e+308); } catch (e) {}