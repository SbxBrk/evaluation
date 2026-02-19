
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    const v4 = ("qkaNK").__proto__;

    v4[Symbol.iterator] = "qkaNK";

    return v4;

}

const v10 = new Worker(f0, { type: "function" });

v10.getMessage(Worker, v10);