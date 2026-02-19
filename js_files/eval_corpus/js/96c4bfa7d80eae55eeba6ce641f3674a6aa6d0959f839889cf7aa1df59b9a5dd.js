
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}

const v4 = constructor(constructor, constructor).Float16Array;

C1 %= Int8Array;

const v9 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v10 = new v4(v9);

v10[31] = v10;

v10.includes(C1);