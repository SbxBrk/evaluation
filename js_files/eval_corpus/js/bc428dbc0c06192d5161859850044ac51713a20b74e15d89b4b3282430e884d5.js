
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function f0(a1, a2, a3) {

    const v5 = Symbol.asyncDispose;

    const v7 = {

        [v5]() {

        },

    };

    await using v8 = v7;

    return v5;

}

const v9 = f0();

f0(v9, v9, f0);

%OptimizeMaglevOnNextCall(f0);