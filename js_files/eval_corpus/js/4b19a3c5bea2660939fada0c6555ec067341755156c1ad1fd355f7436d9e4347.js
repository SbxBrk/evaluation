
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {

    if (!new.target) { throw 'must be called with new'; }

}

const v7 = d8.test;

const t4 = v7.FastCAPI;

const v9 = new t4();

v9.clamp_compare_i64(F0);

const t6 = v7.FastCAPI;

const v12 = new t6();

try { v12.add_all_uint64_typed_array(F0); } catch (e) {}