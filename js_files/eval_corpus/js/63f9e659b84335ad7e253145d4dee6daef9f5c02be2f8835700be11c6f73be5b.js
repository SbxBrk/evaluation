
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Symbol.matchAll;

function f2(a3, a4) {

    return a3;

}

function f6(a7, a8) {

    const v9 = `

        function f10(a11, a12, a13) {

            return f10;

        }

        const v18 = {

            [v1]() {

            },

            p(a16, a17) {

                return v9;

            },

        };

    `;

    return eval(v9);

}

new Worker(f6, { type: "function" });

new Worker(f2, { type: "function" });