
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];

function f1(a2, a3) {

    return a3;

}

function f5(a6, a7) {

    const v8 = `

        function f9(a10, a11, a12) {

            function f13() {

                return a11;

            }

            /\u{12345}\u{23456}/dvi;

            function f15(a16, a17) {

                return a6;

            }

            return f9;

        }

        const v18 = { ...v0 };

    `;

    eval(v8);

    return f5;

}

new Worker(f5, { type: "function" });

new Worker(f1, { type: "function" });