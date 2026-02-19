
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}

const t2 = d8.test.FastCAPI;

const v5 = new t2();

try { v5.sum_int64_as_number(1.7976931348623157e+308, C1); } catch (e) {}