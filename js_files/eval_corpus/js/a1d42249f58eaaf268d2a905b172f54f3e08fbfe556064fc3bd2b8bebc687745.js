
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `

    function f1(a2, a3, a4) {

        for (let i7 = 0, i8 = 10;

            i8;

            (() => {

                const v12 = this.console;

                v12.profile(v12);

                i8--;

            })()) {

        }

        return f1;

    }

    new Worker(f1, { type: "function" });

`;

eval(v0).getMessage();