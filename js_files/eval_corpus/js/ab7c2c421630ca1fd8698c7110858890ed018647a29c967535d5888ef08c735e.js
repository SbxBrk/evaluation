
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    return a1;

}

function f4(a5, a6, a7) {

    Object.defineProperty(a5, f4(), { configurable: true, get: Date, set: f0 });

    eval(a6);

    return Date;

}

new Worker(f4, { type: "function" });