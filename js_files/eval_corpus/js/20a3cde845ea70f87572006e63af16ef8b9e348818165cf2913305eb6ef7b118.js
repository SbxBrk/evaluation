
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v5 = `

        (-3.6704867282452858) ** -3.6704867282452858;

    `;

    eval(v5);

    return eval;

}

const v12 = new Worker(f0, { type: "function" });

v12.getMessage(Worker, Worker, f0);