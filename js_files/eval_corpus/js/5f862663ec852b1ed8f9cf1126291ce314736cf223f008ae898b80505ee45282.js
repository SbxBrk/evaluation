
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /[a-zA-Z0-9]/ug;

function f2(a3, a4, a5) {

    return a3;

}

("function").replace(v0, f2);