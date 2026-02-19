
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        function f5(a6) {

            const v7 = {};

            try {

                v7.o();

            } catch(e9) {

                eval(e9);

            }

            return f5;

        }

        f5(f5());

        const v16 = { [1467691842n]: -65536n };

        return a3;

    }

    return ("p").search(f4);

}

const v22 = new Worker(f0, { type: "function" });

v22.getMessage(Worker, "function", f0);