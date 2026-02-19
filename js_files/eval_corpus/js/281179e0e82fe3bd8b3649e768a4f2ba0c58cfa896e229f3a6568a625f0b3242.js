
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4(a5) {

        const v7 = Symbol.dispose;

        const v9 = {

            [v7]() {

            },

        };

        using v10 = v9;

        class C11 {

        }

        C11.h = C11;

        return C11;

    }

    const t13 = f4(f4);

    new t13();

    return f4;

}

f0();

f0();

%OptimizeFunctionOnNextCall(f0);

f0();