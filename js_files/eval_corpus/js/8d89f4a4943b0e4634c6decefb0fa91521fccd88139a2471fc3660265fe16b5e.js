
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = { maxByteLength: 9 };

const v5 = new ArrayBuffer(6, v3);

const v7 = new Float32Array(v5);

v5.transfer();

function f9(a10, a11, a12) {

    function f14(a15) {

        const v17 = -BigUint64Array;

        Math.clz32(a10);

        v17 ^ BigUint64Array++;

        return a12;

    }

    this.onmessage = f14;

    return v3;

}

const v23 = [v7];

new Worker(f9, { arguments: v23, type: "function" });