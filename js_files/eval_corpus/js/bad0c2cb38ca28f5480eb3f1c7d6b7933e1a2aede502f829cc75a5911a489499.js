
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `

    function f1(a2, a3, a4) {

        for (let i6 = 10, i7 = 10; i7; i7--) {

            function f13() {

                f13.toLocaleString().replace(/(?:a+)*(?<a>.)*/ug, /xyz{1,}^xxx$/vgy);

                return i6;

            }

            f13();

        }

        return f1;

    }

    new Worker(f1, { type: "function" });

`;

const v24 = eval(v0);

v24.getMessage(v24, v0, v24, v0, v0);