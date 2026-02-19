
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    return 389533262;

}

Int8Array.toString = f1;

class C3 {

}

C3.toString = f1;

const v6 = constructor(Int8Array, C3, constructor, C3).Float16Array;

C3 %= Int8Array;

const v11 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v12 = new v6(v11);

v12.includes(C3, 268435441);