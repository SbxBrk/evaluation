
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {

    ("race").codePointAt(f2);

    return "race";

}

function f5(a6) {

    const v7 = `

        function f14(a15, a16, a17) {

            const v19 = Symbol.dispose;

            const v21 = {

                [v19]() {

                },

            };

            using v22 = v21;

            const v37 = {

                [1.7976931348623157e+308](a24, a25) {

                },

                [4]: a15,

                __proto__: 650,

                set g(a27) {

                },

                105: 0,

                ...1172,

                ...a15,

                set b(a29) {

                },

                10000: 85,

                10: 1172,

                [9007199254740991](a31) {

                },

                set b(a33) {

                },

                [a15](a35, a36) {

                },

            };

            new Int8Array();

            new Int32Array();

            let v42 = 2012;

            function f45(a46) {

                v42 -= 10;

                return 9007199254740991;

            }

            f45(Uint8Array);

            new BigUint64Array();

            const v50 = new WeakMap();

            v50.delete(BigUint64Array);

            return a6;

        }

        f14(v7, f2, 650);

        f14();

        %OptimizeFunctionOnNextCall(f14);

        f14();

    `;

    eval(v7);

}

f2.toString = f5;

f2();