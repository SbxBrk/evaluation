
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    try { a1(a3, a1, a2); } catch (e) {}

    const v6 = Symbol.dispose;

    const v8 = {

        [v6]() {

        },

    };

    using v9 = v8;

    a1.g = f0;

    return f0;

}

f0(f0);

%OptimizeMaglevOnNextCall(f0);

f0(f0);