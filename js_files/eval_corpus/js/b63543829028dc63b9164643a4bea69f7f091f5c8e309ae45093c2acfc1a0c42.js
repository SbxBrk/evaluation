
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    ("Ye2").localeCompare();

    return a1;

}

const v9 = new Worker(f0, { type: "function" });

v9.getMessage();