
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v4 = {

        o(a2, a3) {

            return f0;

        },

    };

    return v4;

}

function f6() {

    const v8 = Symbol.dispose;

    const v10 = {

        [v8]() {

        },

    };

    using v11 = v10;

    f0.call(-2.0);

    let v13 = {};

    const v14 = v13--;

    v14 - v14;

    return v8;

}

f6();

f6();

%OptimizeMaglevOnNextCall(f6);

f6();