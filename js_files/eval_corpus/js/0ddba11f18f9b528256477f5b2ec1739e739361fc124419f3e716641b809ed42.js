
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        const v7 = { [1467691842n]: -65536n };

        return a3;

    }

    ("object").search(f4);

}

const v13 = new Worker(f0, { type: "function" });

v13.getMessage();