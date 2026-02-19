
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        function f5(a6, a7, a8) {

            a8 ^ a8;

            return a2;

        }

        return f5;

    }

    for (let v10 = 0; v10 < 5; v10++) {

        ("p").search(f4);

    }

    return f0;

}

const v16 = new Worker(f0, { type: "function" });

v16.getMessage();