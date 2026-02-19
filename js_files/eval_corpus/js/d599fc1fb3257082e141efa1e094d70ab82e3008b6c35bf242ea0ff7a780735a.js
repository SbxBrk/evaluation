
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v5 = new Date();

    v5.toLocaleString();

    return Date;

}

const v10 = new Worker(f0, { type: "function" });

v10.getMessage("function", f0, f0, f0, Worker);