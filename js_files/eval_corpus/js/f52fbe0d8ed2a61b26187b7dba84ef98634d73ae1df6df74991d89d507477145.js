
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Float32Array.toJSON = Symbol;

class C3 extends Float32Array {

    [Float64Array] = Float32Array;

}

const v4 = new C3();

function f5(a6, a7) {

    return a7;

}

const v10 = [v4];

new Worker(f5, { arguments: v10, type: "function" });