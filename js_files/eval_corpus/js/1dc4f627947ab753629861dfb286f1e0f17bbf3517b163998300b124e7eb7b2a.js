
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 127;

function f1(a2) {

    eval();

    const v7 = Math.imul(++v0);

    using v9 = {};

    return v7;

}

f1(v0);

f1();

%OptimizeFunctionOnNextCall(f1);

f1(v0);