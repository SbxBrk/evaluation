
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    return a2;

}

f0 |= f0;

const v5 = d8.test.FastCAPI;

const v6 = new v5();

v6.enforce_range_compare_u64(v5, f0);