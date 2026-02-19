
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    return f0;

}

const v5 = { type: "function" };

new Worker(f0, v5);

function f8(a9, a10, a11) {

    return v5;

}

const v14 = new Worker(f8, { type: "function" });

v14.onmessage = Date;