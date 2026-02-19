
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    class C2 {

    }

    with (/\11/msgiy) {

        C2 instanceof Int8Array;

        const v6 = Symbol.dispose;

        const v8 = {

            [v6]() {

            },

        };

        using v9 = v8;

    }

    return f1;

}

f1();

f1();

%OptimizeFunctionOnNextCall(f1);

f1();