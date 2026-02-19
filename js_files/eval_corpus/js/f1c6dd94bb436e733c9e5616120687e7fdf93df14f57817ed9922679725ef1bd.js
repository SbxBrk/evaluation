
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    function f5() {

        const v7 = [-65536n];

        [[],7,v7,v7,a4];

        Math.atan2();

    }

    ("p").search(f5);

}

const v17 = new Worker(f1, { type: "function" });

v17.getMessage();