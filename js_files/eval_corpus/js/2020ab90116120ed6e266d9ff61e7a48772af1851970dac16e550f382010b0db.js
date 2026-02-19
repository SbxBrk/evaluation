
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v5 = this.console;

    return v5.time(a2, this, v5, v5, f0);

}

const v9 = { type: "function" };

const v10 = new Worker(f0, v9);

v10.getMessage(v10, v9, v10);