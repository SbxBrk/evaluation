
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];

function f2(a3, a4) {

    a4 % a4;

    a4++;

    const v8 = Symbol.dispose;

    const v10 = {

        [v8]() {

        },

    };

    using v11 = v10;

    return v11;

}

f2(f2, v0);

f2(Infinity, v0);

%OptimizeFunctionOnNextCall(f2);

f2();