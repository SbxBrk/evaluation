
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    return a4;

}

const v5 = /C/dgi;

v5.f = v5;

("function").replace(v5, f1);

for (let i9 = 0, i10 = 10; i10; i10--) {

}