
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /[\p{Script_Extensions=Greek}]/gi;

function F1(a3, a4, a5, a6) {

    if (!new.target) { throw 'must be called with new'; }

}

F1.name.replace(v0);