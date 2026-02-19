
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6) {

    return a5;

}

const v9 = [BigInt64Array,-5.0,true];

new Worker(f3, { arguments: v9, type: "function" });