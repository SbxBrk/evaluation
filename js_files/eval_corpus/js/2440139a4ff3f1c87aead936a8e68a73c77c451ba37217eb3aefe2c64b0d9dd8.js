
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v6 = new Date();

    v6.setYear(0);

    v6.setDate(a3);

    return f0;

}

const v11 = { type: "function" };

const v12 = new Worker(f0, v11);

v12.getMessage(Worker, "function", v11, Worker, Worker);