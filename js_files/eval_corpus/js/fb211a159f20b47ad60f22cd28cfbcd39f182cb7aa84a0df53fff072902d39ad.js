
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

const t2 = d8.test.FastCAPI;

const v4 = new t2();

try { v4.sum_int64_as_number(v4, C0); } catch (e) {}