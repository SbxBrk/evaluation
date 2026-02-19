
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new SharedArrayBuffer(16, { maxByteLength: 16 });

const v5 = new Uint8ClampedArray(v3);

for (const v6 in v5) {

    const t3 = constructor().Float16Array;

    const v11 = new t3(v3);

    new Float64Array(v11);

}