
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    function f5(a6) {

    }

    for (let v7 = 0; v7 < 5; v7++) {

        new Worker(f5, { type: "function" });

    }

}

const v15 = new Worker(f1, { type: "function" });

v15.getMessage();