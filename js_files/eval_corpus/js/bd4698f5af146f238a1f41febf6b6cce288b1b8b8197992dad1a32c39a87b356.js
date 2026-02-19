
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {

}

function f5(a6, a7) {

    for (let i = 0; i < 25; i++) {

        JSON.stringify(Array(17601));

    }

    return a6;

}

new Worker(f5, { type: "function" });

new Worker(f1, { type: "function" });