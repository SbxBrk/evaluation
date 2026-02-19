
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        /(?:a*)+(?:a+){0,0}?/;

        return a3;

    }

    ("p").search(f4);

    return "p";

}

const v10 = { type: "function" };

const v11 = new Worker(f0, v10);

v11.getMessage(v10, f0, v11, v10, f0);