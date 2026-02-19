
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function* f0(a1, a2) {

    const v3 = %WasmStruct();

    const v4 = {};

    using v5 = v4;

    for (let i = 0; i < 5; i++) {

        yield* a1;

        v3[9] = v4;

        await using v7 = {};

    }

    return v4;

}

f0();

const v9 = f0();

%OptimizeMaglevOnNextCall(f0);

f0(f0, v9);