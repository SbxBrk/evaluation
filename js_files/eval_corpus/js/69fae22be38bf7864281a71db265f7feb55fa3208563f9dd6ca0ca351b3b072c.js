
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    for (let v6 = 0; v6 < 5; v6++) {

        Math.ceil();

    }

    f1();

}

const v13 = new Worker(f1, { type: "function" });

v13.getMessage();