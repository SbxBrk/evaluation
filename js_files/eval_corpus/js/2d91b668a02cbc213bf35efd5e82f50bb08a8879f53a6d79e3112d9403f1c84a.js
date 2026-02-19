
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {

}

const v5 = constructor(f0, f0, constructor).Float16Array;

const v10 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v11 = new v5(v10);

function f12() {

    return v11;

}

f12[Symbol.species] = f12;

v11.constructor = f12;

v11.filter(f0);