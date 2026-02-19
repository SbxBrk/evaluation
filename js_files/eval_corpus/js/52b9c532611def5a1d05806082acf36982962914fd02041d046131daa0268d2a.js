
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(5);

v2.toSorted();

function f4() {

    with (/\11/msgiy) {

        const v7 = Symbol.dispose;

        const v9 = {

            [v7]() {

            },

        };

        Symbol(v9).description;

        using v12 = v9;

    }

    return f4;

}

f4();

f4();

%OptimizeFunctionOnNextCall(f4);

f4();