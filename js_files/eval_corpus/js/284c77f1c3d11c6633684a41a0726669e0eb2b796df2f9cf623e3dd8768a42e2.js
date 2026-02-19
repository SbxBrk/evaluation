
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    new Int8Array(536870889);

    ("p").search();

    return a2;

}

const v12 = new Worker(f1, { type: "function" });

v12.getMessage();