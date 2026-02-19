
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ("object").valueOf();

function f2() {

    typeof v1;

    eval();

    const v6 = {};

    using v7 = v6;

    return v6;

}

f2();

f2();

%OptimizeMaglevOnNextCall(f2);

f2();