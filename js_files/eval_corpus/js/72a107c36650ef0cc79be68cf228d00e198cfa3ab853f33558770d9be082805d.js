
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(\2)(\1)/mdvsg;

function f1(a2) {

    v0.test(a2);

    return a2;

}

const v4 = f1(v0);

f1(v0);

const v6 = { __proto__: v4 };

%OptimizeFunctionOnNextCall(f1);

f1();