
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {

    return 816583.1565113601;

}

Int8Array.toString = f1;

function f5() {

    return 8;

}

class C6 {

}

C6.valueOf = f5;

const v9 = constructor().Float16Array;

C6 %= Int8Array;

const v14 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v15 = new v9(v14);

v15.valueOf = f5;

v15[31] = v15;

v15.includes(C6);