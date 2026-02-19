
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

}

class C2 extends F0 {

}

function f3() {

    const v5 = Symbol.dispose;

    const v7 = {

        [v5]() {

        },

    };

    using v8 = v7;

    38072 & C2;

    C2 ** 4;

    return F0;

}

f3();

f3();

%OptimizeMaglevOnNextCall(f3);

f3();