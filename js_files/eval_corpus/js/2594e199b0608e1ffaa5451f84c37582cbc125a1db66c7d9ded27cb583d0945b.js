
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

const t2 = d8.test.FastCAPI;

const v4 = new t2();

try { v4.add_all_uint64_typed_array(C0); } catch (e) {}