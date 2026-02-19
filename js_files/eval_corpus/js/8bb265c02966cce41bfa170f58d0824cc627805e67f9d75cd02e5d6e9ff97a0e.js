
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [64,-829185575];

v3[2] = 6.134166572280842e+306 === "symbol";

const v6 = { 10: v3 };

function f7(a8, a9) {

    return a8;

}

const v12 = [v6];

new Worker(f7, { arguments: v12, type: "function" });