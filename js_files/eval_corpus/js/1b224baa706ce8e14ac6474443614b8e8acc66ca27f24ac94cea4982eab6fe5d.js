
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {

    const v5 = Symbol.dispose;

    const v7 = {

        [v5]() {

        },

    };

    const t6 = 15;

    t6[9] -= 1024;

    Math.log(!(+Uint8ClampedArray));

    using v12 = v7;

    return v5;

}

f3();

f3();

%OptimizeMaglevOnNextCall(f3);

f3();