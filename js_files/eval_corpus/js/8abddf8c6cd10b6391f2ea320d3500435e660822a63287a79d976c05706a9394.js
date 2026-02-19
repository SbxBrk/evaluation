
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = 4096 !== 4096;

function f3(a4, a5, a6) {

    const t2 = 255;

    const v7 = t2();

    return v2 ?? (v7 ?? v7);

}

new Worker(f3, { type: "function" });