
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = String.fromCodePoint(65536, [64], 65536);

const v4 = { type: v3 };

class C5 {

    9 = v4;

}

const v6 = new C5();

function f7(a8, a9) {

    return a8;

}

const v12 = [v6];

new Worker(f7, { arguments: v12, type: "function" });