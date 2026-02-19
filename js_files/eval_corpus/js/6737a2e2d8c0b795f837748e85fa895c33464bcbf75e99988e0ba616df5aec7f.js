
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {

    const v3 = BigInt64Array instanceof BigInt64Array;

    const v5 = Symbol.dispose;

    const v7 = {

        value: v3,

        [v5]() {

        },

    };

    using v8 = v7;

    return v7;

}

f1(BigInt64Array);

f1(BigInt64Array);

%OptimizeFunctionOnNextCall(f1);

f1();