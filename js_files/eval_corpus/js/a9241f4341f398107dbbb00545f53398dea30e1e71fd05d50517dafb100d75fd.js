
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        const v5 = [];

        const v8 = {

            p(a7) {

                super.d ||= a7;

                return f4;

            },

        };

        return v5;

    }

    ("p").search(f4);

    return a1;

}

const v13 = { type: "function" };

const v14 = new Worker(f0, v13);

v14.getMessage(v13, f0, v14, f0, v14);