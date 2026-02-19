
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {

    const v3 = Symbol.dispose;

    const v5 = {

        [v3]() {

        },

    };

    using v6 = v5;

    Math.tan(Array(64));

    return f0;

}

const v12 = f0();

f0(v12);

%OptimizeFunctionOnNextCall(f0);

f0(v12);