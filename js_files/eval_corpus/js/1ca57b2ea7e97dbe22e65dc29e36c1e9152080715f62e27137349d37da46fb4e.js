
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = d8.test.FastCAPI.prototype;

try { v3.add_all_no_options(); } catch (e) {}