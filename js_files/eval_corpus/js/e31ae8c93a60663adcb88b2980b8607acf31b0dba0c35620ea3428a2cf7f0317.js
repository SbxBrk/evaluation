
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        class C6 {

        }

        [C6,-65536n];

        return f0;

    }

    ("p").search(f4);

    return a2;

}

const v13 = new Worker(f0, { type: "function" });

v13.getMessage(v13, Worker, v13);