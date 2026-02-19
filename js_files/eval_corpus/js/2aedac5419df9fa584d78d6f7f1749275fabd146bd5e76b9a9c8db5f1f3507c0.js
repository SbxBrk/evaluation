
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        return /Da\nb\bcI(?:a*)+xyz{1,32}/musi;

    }

    return ("p").search(f4);

}

const v11 = new Worker(f0, { type: "function" });

v11.getMessage(v11);