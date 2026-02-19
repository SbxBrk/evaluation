
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    const v3 = Symbol.dispose;

    const v5 = {

        [v3]() {

        },

    };

    using v6 = v5;

    Math.log2([536870912,4] >> BigInt64Array);

    return Symbol;

}

f1();

f1();

%OptimizeMaglevOnNextCall(f1);

f1();