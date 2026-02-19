
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    for (let i7 = 0, i8 = 10; i7 < i8; 2 & i8, i7++) {

    }

    return a4;

}

const v19 = new Worker(f1, { type: "function" });

v19.getMessage();