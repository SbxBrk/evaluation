
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    ("major").search(/[^Zoa*b]/ms);

    return a2;

}

const v10 = new Worker(f0, { type: "function" });

v10.getMessage(Worker, "function", v10, v10);