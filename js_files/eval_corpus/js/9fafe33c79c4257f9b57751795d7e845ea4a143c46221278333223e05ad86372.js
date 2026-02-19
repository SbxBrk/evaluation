
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        const v5 = f4();

        const v10 = {

            m(a7, a8) {

                /(?<a>.)\k<a>y\c!+/sg;

                return v5;

            },

        };

        return f0;

    }

    ("p").search(f4);

    return f4;

}

const v16 = new Worker(f0, { type: "function" });

v16.getMessage(Worker, "function", v16, Worker, Worker);