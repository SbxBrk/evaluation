
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {

    class C4 {

    }

    const v5 = /\11/msgiy;

    with (v5) {

        const v6 = C4 instanceof Int8Array;

        18112 ^ v6;

        const t6 = "undefined";

        t6.length %= ~v6;

        const v10 = Symbol.dispose;

        const v12 = {

            [v10]() {

            },

        };

        const t14 = {};

        t14.g = new.target;

        using v15 = v12;

    }

    return v5;

}

f3();

f3();

%OptimizeFunctionOnNextCall(f3);

f3();