
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /C(?=)/mudi;

v1.h = v1;

function f2(a3) {

    return v1.test(14);

}

f2();

f2(v1);

%OptimizeFunctionOnNextCall(f2);

f2();