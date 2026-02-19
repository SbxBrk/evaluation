
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = String.fromCodePoint(65536);

const v4 = Array(65536);

v4[8697] = v2;

const v6 = JSON.stringify(v4);

function f7(a8, a9) {

    return f7;

}

const v12 = [v6];

new Worker(f7, { arguments: v12, type: "function" });