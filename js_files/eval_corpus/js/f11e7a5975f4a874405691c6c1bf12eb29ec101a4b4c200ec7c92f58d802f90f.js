
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        const v7 = new Uint16Array(2338);

        v7.buffer;

    }

    ("p").search(f4);

}

const v14 = new Worker(f0, { type: "function" });

v14.getMessage();