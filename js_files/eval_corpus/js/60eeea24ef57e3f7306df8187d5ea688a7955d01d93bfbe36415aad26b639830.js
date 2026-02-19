
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -543;

const v1 = v0++;

function f2(a3, a4, a5) {

    function f6() {

        function f7(a8, a9) {

            a9 | f7;

            a9 | v0;

            return a4;

        }

        f7 | a5;

        return v1;

    }

    ("p").search(f6);

    return a3;

}

const v18 = new Worker(f2, { type: "function" });

v18.getMessage();