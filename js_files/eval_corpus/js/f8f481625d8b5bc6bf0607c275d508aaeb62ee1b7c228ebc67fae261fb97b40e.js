
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v5 = ({}).toString();

    v5.match(v5);

    return a3;

}

const v10 = new Worker(f0, { type: "function" });

v10.getMessage(v10, "function", Worker, Worker);