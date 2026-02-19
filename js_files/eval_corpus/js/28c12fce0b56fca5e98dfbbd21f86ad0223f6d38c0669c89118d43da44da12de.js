
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Float16Array;

const v8 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v9 = new v3(v8);

function f10(a11, a12) {

    const v13 = new Uint8ClampedArray(v9);

    return v13;

}

v9.valueOf = f10;

v9[45] = v9;