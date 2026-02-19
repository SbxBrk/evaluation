
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    with (/\11/msgiy) {

        const v3 = Symbol.dispose;

        const v5 = {

            [v3]() {

            },

        };

        new.target ?? new.target;

        using v8 = v5;

    }

    return f0;

}

f0();

f0();

%OptimizeFunctionOnNextCall(f0);

f0();