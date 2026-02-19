
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = new BigInt64Array(BigInt64Array);
FuzzerInjectionPoint(3);
    return v4;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(6);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(7);
        let v13;
FuzzerInjectionPoint(8);
        try { v13 = a12(a7); } catch (e) {}
FuzzerInjectionPoint(9);
        return v13;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f9(f9, f9, f0);
FuzzerInjectionPoint(12);
    class C16 extends Date {

    }
FuzzerInjectionPoint(14);
    const v17 = new C16();
FuzzerInjectionPoint(15);
    v17.getDay();
FuzzerInjectionPoint(16);
    return f0;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v19 = f5(f0, f5, f5);
FuzzerInjectionPoint(19);
const v20 = f5(f0, v19, v19);
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(21);
f5(v20, f0, f5);