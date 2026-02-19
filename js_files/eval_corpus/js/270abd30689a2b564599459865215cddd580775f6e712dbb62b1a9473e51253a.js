
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    ("58543").split(/a\W([a-zA-Z0-9])/mgi);

    return "58543";

}

const v9 = { type: "function" };

const v10 = new Worker(f0, v9);

v10.getMessage(Worker, v9);