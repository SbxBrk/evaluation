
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

    let v6 = {};

    -v6;

    v6--;

    const v9 = v6 | v6;

    v9 % v9;

    return f0;

}

f0();

f0();

%OptimizeMaglevOnNextCall(f0);

f0();