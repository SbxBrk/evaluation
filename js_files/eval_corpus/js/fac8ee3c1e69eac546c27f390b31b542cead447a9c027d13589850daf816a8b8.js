
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    a1[3];

    undefined ?? undefined;

    -16 - -16;

    268435456 + 268435456;

    return f0;

}

const v14 = new Worker(f0, { type: "function" });

v14.getMessage();