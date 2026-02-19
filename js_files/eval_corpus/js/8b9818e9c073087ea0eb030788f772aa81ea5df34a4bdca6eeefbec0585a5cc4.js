
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    /(?=a){9,10}aH0a(?!bbb|bb)cSe90/gi.test();

    return f0;

}

new Worker(f0, { type: "function" });

function f9(a10, a11) {

    return Worker;

}

new Worker(f9, { type: "function" });