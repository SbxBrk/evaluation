
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
f1(f1, f1, f1);
FuzzerInjectionPoint(4);
Int8Array.p12 = false;
FuzzerInjectionPoint(5);
new BigUint64Array(127);
FuzzerInjectionPoint(6);
new Uint8Array();
FuzzerInjectionPoint(7);
for (let i16 = 0; i16 < 10840; i16++) {
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f27(a28) {
FuzzerInjectionPoint(10);
    function f29(a30, a31) {
FuzzerInjectionPoint(11);
        const t10 = a31.constructor;
FuzzerInjectionPoint(12);
        t10(f29);
FuzzerInjectionPoint(13);
        return f27;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    Promise.resolve(Float32Array);
FuzzerInjectionPoint(16);
    Promise(f29);
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
for (let v38 = 0; v38 < 32; v38++) {
FuzzerInjectionPoint(19);
    Int8Array[v38] = v38;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
new Uint32Array(402004024);
FuzzerInjectionPoint(22);