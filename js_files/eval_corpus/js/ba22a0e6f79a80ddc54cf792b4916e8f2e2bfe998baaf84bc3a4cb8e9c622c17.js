
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function f9(a10, a11) {

    const v13 = Symbol.dispose;

    const v15 = {

        [v13]() {

        },

    };

    using v16 = v15;

    const v18 = Symbol.asyncDispose;

    const v20 = {

        [v18]() {

        },

    };

    await using v21 = v20;

    await using v22 = a11;

    return BigInt64Array;

}

f9();