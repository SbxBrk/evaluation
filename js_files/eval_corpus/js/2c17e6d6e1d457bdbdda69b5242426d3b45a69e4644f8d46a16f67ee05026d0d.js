
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v2 = Symbol.dispose;

    function F3() {

        if (!new.target) { throw 'must be called with new'; }

    }

    let v5 = "-6492";

    [,v5,F3] = v5;

    F3 += F3;

    const v7 = {

        [v2]() {

        },

    };

    using v8 = v7;

    return v8;

}

f0();

f0();

%OptimizeMaglevOnNextCall(f0);

f0();