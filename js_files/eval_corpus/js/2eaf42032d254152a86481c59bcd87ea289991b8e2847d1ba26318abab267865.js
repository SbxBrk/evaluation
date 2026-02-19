
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `

    function f1(a2, a3, a4) {

        for (let [i11, i12] = (() => {

                constructor(constructor).performance.measureMemory();

                return [0, 10];

            })();

            i12;

            (() => {

                for (let i = 0; i < 50; i++) {

                    0 < 23683;

                }

                this.console.profile();

                i12--;

            })()) {

        }

        return a4;

    }

    new Worker(f1, { type: "function" });

`;

const v29 = eval(v0);

v29.getMessage(eval, v0, v29);