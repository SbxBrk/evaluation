
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        const v5 = /05[\xf0\x9f\x92\xa9-\xf4\x8f\xbf\xbf](?<!a)a\s+/ug;

        const v10 = {

            get g() {

                [];

                3 || 3;

                return v5;

            },

        };

        return v5;

    }

    ("p").search(f4);

    return a3;

}

const v16 = new Worker(f0, { type: "function" });

v16.getMessage();