
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /W/dsgi;

function f2(a3, a4) {

    for (const v6 in arguments) {

        arguments >>> -1024;

    }

    const v9 = Symbol.dispose;

    const v11 = {

        [v9]() {

        },

    };

    using v12 = v11;

    return v12;

}

const v13 = f2();

f2();

%OptimizeMaglevOnNextCall(f2);

f2(v1, v13);