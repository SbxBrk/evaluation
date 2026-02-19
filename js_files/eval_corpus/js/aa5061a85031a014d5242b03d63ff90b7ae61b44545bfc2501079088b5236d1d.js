
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        [[a3,a3]];

        /wE\b/mu;

        return a3;

    }

    ("p").search(f4);

    return a1;

}

const v13 = new Worker(f0, { type: "function" });

v13.getMessage();