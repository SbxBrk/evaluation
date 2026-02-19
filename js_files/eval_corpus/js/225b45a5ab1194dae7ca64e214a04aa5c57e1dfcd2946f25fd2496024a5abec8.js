
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = this.Float16Array;
FuzzerInjectionPoint(3);
    const v6 = new Int8Array(v4);
FuzzerInjectionPoint(4);
    v6.constructor = f0;
FuzzerInjectionPoint(5);
    v6.slice();
FuzzerInjectionPoint(6);
    return v4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f8(a9) {
FuzzerInjectionPoint(9);
    const v14 = new SharedArrayBuffer(2018, { maxByteLength: 2018 });
FuzzerInjectionPoint(10);
    const v16 = new Uint16Array(v14);
FuzzerInjectionPoint(11);
    return v16;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0[Symbol.species] = f8;
FuzzerInjectionPoint(14);
f0(f0, f0);
FuzzerInjectionPoint(15);