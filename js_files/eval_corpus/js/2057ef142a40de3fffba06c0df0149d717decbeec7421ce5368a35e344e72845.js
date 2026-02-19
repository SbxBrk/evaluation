
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    const v3 = Symbol.dispose;

    const v5 = {

        [v3]() {

        },

    };

    +"number";

    using v7 = v5;

    return "number";

}

f1();

f1();

%OptimizeMaglevOnNextCall(f1);

f1();