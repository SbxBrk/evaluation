
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        function f5(a6, a7) {

            a7 | a6;

            a7 | a7;

            return f5;

        }

        return a1;

    }

    ("p").search(f4);

    return f0;

}

const v15 = new Worker(f0, { type: "function" });

v15.getMessage();