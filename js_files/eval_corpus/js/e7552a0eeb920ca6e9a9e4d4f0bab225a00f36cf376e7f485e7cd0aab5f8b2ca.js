
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    a3();

    [3,13,-536870912,6,512,-268435456];

    return f0;

}

const v9 = new Worker(f0, { type: "function" });

v9.getMessage();