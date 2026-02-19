
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v2 = Symbol.dispose;

    typeof WeakMap;

    const v6 = {

        [v2]() {

        },

    };

    using v7 = v6;

    return Symbol;

}

f0();

f0();

%OptimizeMaglevOnNextCall(f0);

f0();