
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        return Uint8ClampedArray | "MIN_VALUE";

    }

    ("p").search(f4);

    return a1;

}

const v12 = { type: "function" };

const v13 = new Worker(f0, v12);

v13.getMessage(v13, f0, v13, v12, f0);