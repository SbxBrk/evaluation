
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function f0(a1, a2, a3) {

    const v4 = {};

    v4[Symbol.asyncDispose] = f0;

    await using v7 = v4;

    return v4;

}

const v8 = f0();

function f9(a10, a11, a12) {

    return a11;

}

v8.catch(f9);