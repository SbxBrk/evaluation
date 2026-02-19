
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        function f5(a6, a7) {

            a7?.forEach;

            f5 ?? f5;

            const v19 = {

                p(a11, a12) {

                    a11?.constructor;

                    a12 ?? a12;

                    const v15 = a12 ?? a12;

                    v15 ?? v15;

                    const v17 = a12 ?? a12;

                    v17 ?? v17;

                    return f5;

                },

            };

            return v19;

        }

        return f5;

    }

    ("p").search(f4);

    return f0;

}

const v25 = new Worker(f0, { type: "function" });

v25.getMessage("function", "function", v25, Worker);