
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    /[^Y(?:ab)?]/udiy;

    const v3 = Symbol.dispose;

    const v5 = {

        [v3]() {

        },

    };

    using v6 = v5;

    delete Symbol[106];

    return f0;

}

f0();

f0();

%OptimizeMaglevOnNextCall(f0);

f0();