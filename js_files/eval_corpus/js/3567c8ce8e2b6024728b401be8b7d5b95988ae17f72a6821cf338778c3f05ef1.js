
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /r(?:foo)+/dgiy;

function F1(a3, a4, a5) {

    if (!new.target) { throw 'must be called with new'; }

}

("valueOf").replace(v0, F1);