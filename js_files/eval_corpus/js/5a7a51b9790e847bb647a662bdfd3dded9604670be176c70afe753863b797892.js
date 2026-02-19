
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(127);

function f3() {

    const v6 = constructor(v2, v2, f3, constructor, constructor).Float16Array;

    const v11 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

    const v12 = new v6(v11);

    return v12;

}

Object.defineProperty(f3, Symbol.species, { enumerable: true, value: f3 });

v2.constructor = f3;

v2.slice();