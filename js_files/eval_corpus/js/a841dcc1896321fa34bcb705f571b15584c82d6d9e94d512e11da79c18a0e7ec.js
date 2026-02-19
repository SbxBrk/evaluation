
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {

    function f3() {

        const v5 = Symbol.dispose;

        const v7 = {

            [v5]() {

            },

        };

        Math.log(!(+Uint8ClampedArray));

        using v12 = v7;

        return v7;

    }

    f3();

    f3();

    return f0;

}

f0();

f0(f0);

%OptimizeFunctionOnNextCall(f0);

f0();