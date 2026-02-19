
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `

    function f1(a2, a3, a4) {

        const v7 = new Int8Array(178088607);

        function f8(a9, a10, a11) {

            for (let v12 = 0; v12 < 5; v12++) {

            }

        }

        f8(v7, a2, f1);

        return f8();

    }

    new Worker(f1, { type: "function" });

`;

const v20 = eval(v0);

v20.getMessage(v20, v20, v20);