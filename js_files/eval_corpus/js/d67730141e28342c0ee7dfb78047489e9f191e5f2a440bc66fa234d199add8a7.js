
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `

    function f1(a2, a3, a4) {

        for (let i7 = 0, i8 = 10;

            i8;

            (() => {

                const v12 = this.console;

                const v13 = %WasmArray();

                v12.profile();

                i8--;

            })()) {

        }

        return a2;

    }

    new Worker(f1, { type: "function" });

`;

eval(v0).getMessage();