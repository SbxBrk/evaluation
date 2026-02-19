
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    ("race").codePointAt(f0);

    return f0;

}

function f3(a4) {

    const v5 = `

        function f12(a13, a14, a15) {

            const v17 = Symbol.dispose;

            const v19 = {

                [v17]() {

                },

            };

            using v20 = v19;

            const v35 = {

                [a13](a22, a23) {

                },

                [4]: a13,

                __proto__: BigInt64Array,

                set g(a25) {

                },

                105: 0,

                ...1172,

                ...a13,

                set b(a27) {

                },

                10000: 85,

                [9007199254740991](a29) {

                },

                set b(a31) {

                },

                [a13](a33, a34) {

                },

            };

            new Int8Array(a14, 4, a14);

            new Int32Array(v19);

            return Int8Array;

        }

        f12();

        f12();

        %OptimizeFunctionOnNextCall(f12);

        f12();

    `;

    eval(v5);

    return a4;

}

f0.toString = f3;

f0();