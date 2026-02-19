
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

}

const t3 = d8.test.FastCAPI;

const v6 = new t3();

v6.enforce_range_compare_i64(undefined, F0);