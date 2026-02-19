
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ![4,-61572,9,1957989437,1073741824,128,-2];

const v4 = Array(2187);

function f5(a6, a7) {

    return a6;

}

const v10 = [v4];

v10[0].fill(v1);

new Worker(f5, { type: "function", arguments: v10 });