
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = {

    [Symbol]() {

    },

};

function f3(a4, a5, a6) {

    function f7() {

        class C11 {

            #h = Int8Array;

            constructor(a13, a14, a15, a16) {

                try {

                    const t10 = 1887;

                    t10.#h = 512;

                } catch(e17) {

                }

            }

        }

        new C11(512, C11, 512, 1887);

        return /3([xyz](ab)\1+)+/mudg;

    }

    ("p").search(f7);

}

const v25 = new Worker(f3, { type: "function" });

v25.getMessage();