
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float32Array(64);

class C4 extends Float32Array {

    [Float64Array] = v3;

}

const v5 = new C4();

function f6(a7, a8) {

    function f10(a11) {

        let {"g":v12,} = a11;

        return this;

    }

    this.onmessage = f10;

    return a8;

}

const v15 = [v5];

new Worker(f6, { arguments: v15, type: "function" });