
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(1205, { maxByteLength: 389533262 });

const t1 = constructor(constructor, v5).Float16Array;

const v9 = new t1(v5);

function f10() {

    return 268435441;

}

v9.valueOf = f10;

v9[424] = v9;

v9.indexOf(Infinity);