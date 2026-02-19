
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Symbol(Symbol);

function f2(a3, a4, a5) {

    return a4;

}

const v8 = ["function",v1];

new Worker(f2, { arguments: v8, type: "function" });