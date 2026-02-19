
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /6v/y;

function f1() {

    const v3 = Symbol.dispose;

    const v5 = {

        [v3]() {

        },

    };

    using v6 = v5;

    "651773283" > 4294967295n;

    v0 + 257;

    return 4294967295n;

}

f1();

f1();

%OptimizeMaglevOnNextCall(f1);

f1();