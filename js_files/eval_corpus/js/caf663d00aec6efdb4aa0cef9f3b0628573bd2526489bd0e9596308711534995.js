
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(\2)(\1)/mdvsg;

function f1(a2) {

    v0.test(a2);

    return f1;

}

const v4 = f1(f1);

f1();

%OptimizeFunctionOnNextCall(f1);

f1(v4);