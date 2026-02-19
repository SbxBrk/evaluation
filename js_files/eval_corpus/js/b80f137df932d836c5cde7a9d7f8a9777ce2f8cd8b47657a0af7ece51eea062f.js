
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 14;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    const v5 = { maxByteLength: 1453 };
FuzzerInjectionPoint(6);
    const v7 = new SharedArrayBuffer(1453, v5);
FuzzerInjectionPoint(7);
    const v9 = new Uint8Array(v7);
FuzzerInjectionPoint(8);
    v9.lastIndexOf(14);
FuzzerInjectionPoint(9);
    return v5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1.valueOf = f2;
FuzzerInjectionPoint(12);
~f1;
FuzzerInjectionPoint(13);