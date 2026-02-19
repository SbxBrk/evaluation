
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function f0(a1, a2) {

    const v4 = Symbol.asyncDispose;

    const v6 = {

        [v4]() {

        },

    };

    await using v7 = v6;

    return v6;

}

f0();