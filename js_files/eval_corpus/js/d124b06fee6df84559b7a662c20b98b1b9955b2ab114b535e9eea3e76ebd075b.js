
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = new Uint8Array(274);
FuzzerInjectionPoint(5);
function f5(a6, a7) {
FuzzerInjectionPoint(6);
    return a6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(9);
    let v12 = 0;
FuzzerInjectionPoint(10);
    do {
FuzzerInjectionPoint(11);
        const v13 = v4[7];
FuzzerInjectionPoint(12);
        BigUint64Array.__proto__ = f0;
FuzzerInjectionPoint(13);
        v13 % v12;
FuzzerInjectionPoint(14);
        v12++;
FuzzerInjectionPoint(15);
    } while (v12 < 8)
FuzzerInjectionPoint(16);
    try { a10(v12, f0); } catch (e) {}
FuzzerInjectionPoint(17);
    return f8;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f8(f5, f8);
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(21);
f8();
FuzzerInjectionPoint(22);