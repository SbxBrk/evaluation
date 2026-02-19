
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {

    Array(256).includes(Symbol, 256);

    const v7 = Symbol.dispose;

    const v9 = {

        [v7]() {

        },

    };

    using v10 = v9;

    class C11 {

        d;

    }

    return f0;

}

f0(f0);

f0();

%OptimizeFunctionOnNextCall(f0);

f0();