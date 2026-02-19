
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ("e").__proto__;

const v2 = { f: v1 };

function f3(a4, a5) {

    return v2;

}

const v8 = [v2];

new Worker(f3, { arguments: v8, type: "function" });