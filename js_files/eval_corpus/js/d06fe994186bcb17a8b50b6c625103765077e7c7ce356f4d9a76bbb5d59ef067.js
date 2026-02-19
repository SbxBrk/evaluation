
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function* f0(a1, a2) {

    const v4 = Symbol.dispose;

    const v6 = {

        [v4]() {

            return v4;

        },

    };

    using v7 = v6;

    return a1;

}

%PrepareFunctionForOptimization(f0);

%OptimizeFunctionOnNextCall(f0);

f0(f0, f0);