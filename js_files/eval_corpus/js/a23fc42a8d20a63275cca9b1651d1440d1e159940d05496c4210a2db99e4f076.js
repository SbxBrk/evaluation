
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}

function f2(a3, a4) {

    return 798895540;

}

C1[Symbol.toPrimitive] = f2;

const v12 = new SharedArrayBuffer(153, { maxByteLength: 153 });

const v13 = new Float32Array(v12);

Int16Array[0] = C1;

const t9 = constructor().Float16Array;

const v18 = new t9(Int16Array);

v13.set(v18);