
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `

    function f1(a2, a3, a4) {

        function f5(a6, a7, a8) {

            for (let v9 = 0; v9 < 5; v9++) {

                function f10(a11, a12, a13) {

                    typeof a12 === f1;

                    return f10;

                }

                f10(a3, a6, v9);

            }

            return f5;

        }

        f5();

        f5();

        return f1;

    }

    new Worker(f1, { type: "function" });

`;

eval(v0).getMessage(v0, v0, eval);