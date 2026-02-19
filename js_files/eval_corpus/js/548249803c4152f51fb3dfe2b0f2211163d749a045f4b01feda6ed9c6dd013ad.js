
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(\2)(\1)+/dsg;

function f2(a3, a4, a5) {

    return a5;

}

("function").anchor().replace(v0, f2);