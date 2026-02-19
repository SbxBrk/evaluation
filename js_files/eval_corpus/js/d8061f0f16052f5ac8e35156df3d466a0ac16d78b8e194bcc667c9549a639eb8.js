
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    function f5() {

        function f6(a7, a8) {

            a8 | a7;

            a8 | -543;

            return f5;

        }

        f6 | f6;

        return a2;

    }

    ("p").search(f5);

    return a2;

}

const v17 = new Worker(f1, { type: "function" });

v17.getMessage();