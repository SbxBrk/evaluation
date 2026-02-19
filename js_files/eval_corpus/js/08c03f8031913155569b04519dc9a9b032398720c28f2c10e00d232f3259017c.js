
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {

    if (!new.target) { throw 'must be called with new'; }

}

const v5 = new F0(F0, F0, F0);

function f6() {

    const v8 = Symbol.dispose;

    const v10 = {

        [v8]() {

        },

    };

    using v11 = v10;

    for (const v12 in F0) {

        v5[v12];

    }

    return v10;

}

f6();

f6();

%OptimizeMaglevOnNextCall(f6);

f6();