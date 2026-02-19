
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-10969,1024,5];

const v1 = v0.flat(v0);

const v2 = { 1073741825: v1 };

function f3(a4, a5) {

    return a4;

}

const v8 = [v2];

new Worker(f3, { arguments: v8, type: "function" });