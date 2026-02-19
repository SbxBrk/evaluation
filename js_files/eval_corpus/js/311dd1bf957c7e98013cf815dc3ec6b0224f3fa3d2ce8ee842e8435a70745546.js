
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v1 = [11,-46062,11,8402];

    const v3 = Symbol.dispose;

    const v5 = {

        [v3]() {

        },

    };

    using v6 = v5;

    ~v1;

    v1 & v1;

    return Symbol;

}

f0();

f0();

%OptimizeMaglevOnNextCall(f0);

f0();