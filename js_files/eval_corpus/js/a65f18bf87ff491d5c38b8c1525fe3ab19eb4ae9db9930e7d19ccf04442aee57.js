
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function f0(a1, a2) {

    const v5 = {

        [Symbol]() {

        },

    };

    const v6 = Symbol.asyncDispose;

    const v8 = {

        [v6]() {

        },

    };

    await using v9 = v8;

    await using v10 = a2;

    return v6;

}

const v11 = f0();

function f12() {

    return v11;

}

const v13 = f12.bind;

try { new v13(v11, f12, v11); } catch (e) {}