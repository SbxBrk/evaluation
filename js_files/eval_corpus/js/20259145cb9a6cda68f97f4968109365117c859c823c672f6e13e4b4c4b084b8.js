
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v2 = Symbol.dispose;

    const v4 = {

        [v2]() {

        },

    };

    const v7 = {

        __proto__: null,

        n() {

            return f0;

        },

    };

    using v8 = v4;

    return v8;

}

f0();

f0();

%OptimizeMaglevOnNextCall(f0);

f0();