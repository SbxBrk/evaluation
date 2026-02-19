
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v7 = new SharedArrayBuffer(4, { maxByteLength: 256 });
FuzzerInjectionPoint(5);
const v9 = new BigUint64Array(v7);
FuzzerInjectionPoint(6);
function f10() {
FuzzerInjectionPoint(7);
    return v7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f10.apply(f1, v9);
FuzzerInjectionPoint(10);