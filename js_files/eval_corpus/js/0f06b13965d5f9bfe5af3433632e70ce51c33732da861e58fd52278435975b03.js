
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {

    if (!new.target) { throw 'must be called with new'; }

}

const t3 = d8.test.FastCAPI;

const v10 = new t3();

v10.add_all_sequence(1000, F0);