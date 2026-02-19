
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -6;

const v2 = `

    function f3(a4, a5, a6) {

        function f7(a8, a9, a10) {

            for (let v11 = 0; v11 < 5; v11++) {

                function f12(a13, a14, a15) {

                    v0 = 2533;

                    return 2533;

                }

                f12(a5, f12, a5);

            }

            return f7;

        }

        const v17 = f7();

        f7(v17, v0, v17);

        return v2;

    }

    new Worker(f3, { type: "function" });

`;

eval(v2).getMessage();