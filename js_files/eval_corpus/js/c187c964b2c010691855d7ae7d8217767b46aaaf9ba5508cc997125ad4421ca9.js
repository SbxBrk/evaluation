
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = d8.test.FastCAPI.prototype;

try { v3.throw_no_fallback(v3, d8, v3); } catch (e) {}