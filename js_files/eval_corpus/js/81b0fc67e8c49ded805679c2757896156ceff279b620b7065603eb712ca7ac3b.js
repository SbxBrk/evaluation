
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

const v3 = constructor().Float16Array;

const v7 = /ii?/mu.exec();

v7.__proto__ = C0;

const v10 = new SharedArrayBuffer(9, { maxByteLength: 1024 });

const v11 = new v3(v10);

v11.set(v7);