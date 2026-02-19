
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v2 = Symbol.dispose;

    const v4 = {

        [v2]() {

        },

    };

    using v5 = v4;

    const v7 = undefined >>> undefined;

    const v8 = v7 != v7;

    v8 && v8;

}

f0();

f0();

%OptimizeMaglevOnNextCall(f0);

f0();