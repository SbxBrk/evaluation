
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    return f0;

}

function f1() {

    const v3 = Symbol.dispose;

    const v5 = {

        [v3]() {

        },

    };

    using v6 = v5;

    f0.prototype;

    const v8 = {};

    const v9 = v8 | v8;

    v9 | v9;

    return f0;

}

f1();

f1();

%OptimizeMaglevOnNextCall(f1);

f1();