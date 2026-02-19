
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    /s9ab|cAab|c?/dvgi["exec"]();

    return f0();

}

const v11 = new Worker(f0, { type: "function" });

v11.getMessage();