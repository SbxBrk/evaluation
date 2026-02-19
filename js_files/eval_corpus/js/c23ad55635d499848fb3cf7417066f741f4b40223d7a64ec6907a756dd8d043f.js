
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    return a4;

}

const v5 = /C/dgi;

("function").anchor("function").replace(v5, f1);

for (let i10 = 0, i11 = 10; i11; i11--) {

}