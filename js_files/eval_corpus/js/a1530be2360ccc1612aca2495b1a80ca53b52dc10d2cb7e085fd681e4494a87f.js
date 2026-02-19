
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = /W/dsgi;

function f3(a4, a5) {

    for (const v7 in arguments) {

        arguments ^ 411072070;

    }

    5 & a4;

    const v11 = Symbol.dispose;

    const v13 = {

        [v11]() {

        },

    };

    using v14 = v13;

    return v14;

}

f3();

f3();

%OptimizeMaglevOnNextCall(f3);

f3(v2);