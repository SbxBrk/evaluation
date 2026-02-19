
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

    function f6(a7) {

        return f6;

    }

    f6 * 23588;

    return f0;

}

f0();

f0();

%OptimizeMaglevOnNextCall(f0);

f0();