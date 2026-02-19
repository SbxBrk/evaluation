
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = /(?<=a)/mudi;

    v4.exec(a1);

    return v4;

}

const v8 = { type: "function" };

const v9 = new Worker(f0, v8);

v9.getMessage(Worker, Worker, "function", v9, v8);