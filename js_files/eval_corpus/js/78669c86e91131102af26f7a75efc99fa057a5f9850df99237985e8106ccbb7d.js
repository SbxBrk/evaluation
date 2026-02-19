
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1434119098,49916,536870887,-1024,-4294967297];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    class C5 {

    }
FuzzerInjectionPoint(5);
    const v7 = Math.trunc(v0);
FuzzerInjectionPoint(6);
    v7 - v7;
FuzzerInjectionPoint(7);
    const v9 = Math.log10(Math);
FuzzerInjectionPoint(8);
    function f10(a11, a12, a13) {
FuzzerInjectionPoint(9);
        try { a11(); } catch (e) {}
FuzzerInjectionPoint(10);
        const v15 = a13++;
FuzzerInjectionPoint(11);
        v15 | v15;
FuzzerInjectionPoint(12);
        return a12;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f10(f10, C5, v9);
FuzzerInjectionPoint(15);
    return v0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f1(v0, f1, f1);
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(20);
f1();