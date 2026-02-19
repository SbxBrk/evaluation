
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1(a2, a3) {
FuzzerInjectionPoint(5);
    const v6 = new ArrayBuffer(4);
FuzzerInjectionPoint(6);
    new BigUint64Array(v6);
FuzzerInjectionPoint(7);
    return a3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0.valueOf = f1;
FuzzerInjectionPoint(10);
try { ("forEach").codePointAt(f0); } catch (e) {}
FuzzerInjectionPoint(11);