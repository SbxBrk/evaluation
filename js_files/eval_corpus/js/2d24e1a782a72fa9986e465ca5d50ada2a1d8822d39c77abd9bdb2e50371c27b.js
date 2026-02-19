
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor(-3, Symbol).Float16Array;

const v9 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v10 = new v4(v9);

function f11() {

    return -3;

}

v10[Symbol.toPrimitive] = f11;

v10[466] = v10;

function f13() {

    return v10;

}

f13[Symbol.species] = f13;

v10.constructor = f13;

v10.slice();