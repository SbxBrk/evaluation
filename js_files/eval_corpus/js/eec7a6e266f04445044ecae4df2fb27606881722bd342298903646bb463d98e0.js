
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

}

function f4() {

    const v5 = F0 - F0;

    F0[v5] |= 13;

    const v7 = Symbol.dispose;

    const v9 = {

        [v7]() {

        },

    };

    using v10 = v9;

    const v12 = { a: 2455, a: -163530867 };

    return v5;

}

f4();

f4();

const v17 = { a: -4294967295, a: -163530867 };

%OptimizeMaglevOnNextCall(f4);

f4();