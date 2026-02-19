
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `

    function f1(a2, a3, a4) {

        for (let i7 = 0, i8 = 10;

            i8;

            (() => {

                let v12 = 0;

                do {

                    v12++;

                } while (v12 < 23683)

                this.console.profile();

                i8--;

            })()) {

        }

        return a2;

    }

    new Worker(f1, { type: "function" });

`;

eval(v0).getMessage();