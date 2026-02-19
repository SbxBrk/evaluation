
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    function f2(a3, a4, a5) {

        do {

        } while ((() => {

                for (let [i10, i11] = (() => {

                        0 & 0;

                        return [0, 10];

                    })();

                    i10 !== i10, i11 >>> i11, i10;

                    ) {

                }

                return 0;

            })())

        const v21 = {

            [f2](a19, a20) {

            },

        };

        Array();

    }

}

new Worker(f1, { type: "function" });