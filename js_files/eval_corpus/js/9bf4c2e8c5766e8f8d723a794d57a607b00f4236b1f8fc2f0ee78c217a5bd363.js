
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function f1(a2, a3, a4) {

    const v6 = Symbol.asyncDispose;

    const v8 = {

        [v6]() {

        },

    };

    await using v9 = v8;

    a3 = 512;

    return f1;

}

f1(512, f1, 512);

f1();

%OptimizeMaglevOnNextCall(f1);