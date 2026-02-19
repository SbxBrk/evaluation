
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = d8.test;

const t1 = v1.FastCAPI;

const v3 = new t1();

try { v3.add_all_overload(v1); } catch (e) {}