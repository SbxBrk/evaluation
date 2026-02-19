
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    /a\b!*/mdvgi.exec(a3);

    return f0;

}

const v9 = new Worker(f0, { type: "function" });

v9.getMessage(v9, v9, Worker, v9, f0);