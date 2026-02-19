
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {

    const v5 = Symbol.dispose;

    const v7 = {

        [v5]() {

        },

    };

    using v8 = v7;

}

Uint16Array.toString = f1;

const v10 = new Float32Array(Uint16Array, Float32Array, Uint16Array);

v10[1073741824] = Uint16Array;