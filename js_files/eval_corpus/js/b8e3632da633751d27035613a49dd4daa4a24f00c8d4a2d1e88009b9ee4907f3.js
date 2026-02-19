
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4() {

    const v6 = Symbol.dispose;

    -7.934380451229542e+307 instanceof Int8Array;

    const v9 = undefined ** 4096;

    2147483647 >>> v9;

    const v12 = {

        [v6]() {

        },

    };

    Math.log10(414940.3264763027);

    using v16 = v12;

    return v9;

}

f4();

f4();

%OptimizeMaglevOnNextCall(f4);

f4();