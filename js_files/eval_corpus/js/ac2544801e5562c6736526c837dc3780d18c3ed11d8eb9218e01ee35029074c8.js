
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {

    if (!new.target) { throw 'must be called with new'; }

}

const v4 = `

    function f5(a6, a7, a8) {

        for (let i11 = 0, i12 = 10;

            i12;

            (() => {

                let v16 = 0;

                for (let i = 0; i < 500; i++) {

                    v16++;

                    v16 < 23683;

                }

                this.console.profile();

                i12--;

            })()) {

        }

    }

    new Worker(f5, { type: "function" });

`;

eval(v4).getMessage();