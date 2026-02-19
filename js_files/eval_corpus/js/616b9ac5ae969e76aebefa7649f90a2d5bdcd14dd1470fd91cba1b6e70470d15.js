
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    function f1(a2, a3, a4) {

        function f5() {

            return /3([xyz](ab)\1+)+/mudg;

        }

        ("p").search(f5);

        return f0;

    }

    const v12 = new Worker(f1, { type: "function" });

    v12.getMessage();

    return f0;

}

f0();