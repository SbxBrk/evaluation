
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {

    class C5 {

        static [1542698282] = 1000000.0;

    }

    for (const v6 in C5) {

    }

    const v7 = Symbol.dispose;

    const v9 = {

        [v7]() {

        },

    };

    using v10 = v9;

    return a1;

}

f0(f0);

const v12 = f0();

%OptimizeFunctionOnNextCall(f0);

f0(v12);