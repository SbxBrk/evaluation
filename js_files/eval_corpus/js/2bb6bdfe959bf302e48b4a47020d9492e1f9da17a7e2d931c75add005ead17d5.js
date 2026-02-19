
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    function f5() {

        function f6(a7, a8) {

            a8 | f6;

            a8 | -543;

            return f1;

        }

        f6 | a4;

        return f6;

    }

    return ("p").search(f5);

}

const v17 = new Worker(f1, { type: "function" });

v17.getMessage(f1);