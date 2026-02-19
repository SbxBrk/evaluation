
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {

    if (!new.target) { throw 'must be called with new'; }

}

const t3 = d8.test.FastCAPI;

const v6 = new t3();

v6.clamp_compare_u64(F1, v6, 10000);