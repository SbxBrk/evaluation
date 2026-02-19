
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function f0(a1, a2) {

    const v4 = Symbol.dispose;

    const v6 = {

        [v4]() {

        },

    };

    using v7 = v6;

    await using v8 = a2;

    return f0;

}

f0();