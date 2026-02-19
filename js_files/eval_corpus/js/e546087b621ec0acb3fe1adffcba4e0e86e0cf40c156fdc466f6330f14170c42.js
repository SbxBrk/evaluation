
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 25; v4++) {

    }

    return typeof a3 === "string";

}

new Worker(f0, { type: "function" });

function f12(a13, a14) {

    return a13;

}

new Worker(f12, { type: "function" });