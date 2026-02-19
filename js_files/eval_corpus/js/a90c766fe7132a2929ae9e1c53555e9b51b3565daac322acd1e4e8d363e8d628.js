
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {

    a1--;

    const v4 = Symbol.dispose;

    const v6 = {

        [v4]() {

        },

    };

    using v7 = v6;

    class C8 {

    }

    C8.h = C8;

    return f0;

}

f0(f0);

f0(f0);

%OptimizeFunctionOnNextCall(f0);

f0();