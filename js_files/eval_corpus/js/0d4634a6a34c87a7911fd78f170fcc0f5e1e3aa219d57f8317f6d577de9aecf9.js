
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v3 = Symbol.dispose;
FuzzerInjectionPoint(3);
    function f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(4);
        const v9 = a5++;
FuzzerInjectionPoint(5);
        v9 ^ v9;
FuzzerInjectionPoint(6);
        return v3;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    let v11;
FuzzerInjectionPoint(9);
    try { v11 = f4(v3); } catch (e) {}
FuzzerInjectionPoint(10);
    f4(-2.0);
FuzzerInjectionPoint(11);
    return v11;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);