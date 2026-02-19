
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    return a3;

}

function f4() {

    const v6 = Symbol.dispose;

    const v8 = {

        [v6]() {

        },

    };

    using v9 = v8;

    f0 >>> f0;

    return f0;

}

f4();

f4();

%OptimizeMaglevOnNextCall(f4);

f4();