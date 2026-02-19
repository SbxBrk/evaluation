
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        const v9 = {

            n(a6, a7) {

                /87((x)(x)(x)\1*(l(?!\1(a\1)\1)\1Xa\wa(?=b)))+/mvg;

                return a6;

            },

        };

        return v9;

    }

    ("p").search(f4);

    return a2;

}

const v15 = new Worker(f0, { type: "function" });

v15.getMessage("function", v15);