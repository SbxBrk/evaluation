
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ("e").__proto__;

const v3 = {};

v3.b = -268435456;

function f4(a5, a6) {

    return a5;

}

const v9 = [v3,v2];

new Worker(f4, { arguments: v9, type: "function" });