
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 13 == 13;

const v4 = Array(4096);

v4.fill(v1);

function f6(a7, a8, a9) {

    return f6;

}

const v12 = [v4];

new Worker(f6, { arguments: v12, type: "function" });