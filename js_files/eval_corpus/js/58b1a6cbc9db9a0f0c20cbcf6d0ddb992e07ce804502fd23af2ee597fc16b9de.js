
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {

    if (!new.target) { throw 'must be called with new'; }

}

function f5() {

    const v7 = Symbol.dispose;

    const v9 = {

        [v7]() {

        },

    };

    using v10 = v9;

    for (const v11 in F0) {

        const v12 = F0[v11];

        v12 ?? v12;

    }

    return v10;

}

f5();

f5();

%OptimizeMaglevOnNextCall(f5);

f5();