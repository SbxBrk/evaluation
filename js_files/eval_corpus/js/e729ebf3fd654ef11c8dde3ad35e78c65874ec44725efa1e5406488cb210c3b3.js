
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {

    const v6 = Symbol.dispose;

    const v8 = {

        [v6]() {

        },

    };

    using v9 = v8;

    !{ ..."undefined" };

}

f2();

f2();

%OptimizeMaglevOnNextCall(f2);

f2();