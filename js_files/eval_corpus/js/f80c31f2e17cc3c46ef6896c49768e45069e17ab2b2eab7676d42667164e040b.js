
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    gc();

    for (let i = 0; i < 25; i++) {

    }

    return f0;

}

const v7 = { type: "function" };

new Worker(f0, v7);

function f9(a10, a11, a12) {

    return v7;

}

new Worker(f9, { type: "function" });