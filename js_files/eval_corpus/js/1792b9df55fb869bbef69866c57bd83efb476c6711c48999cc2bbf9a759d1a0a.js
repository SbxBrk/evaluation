
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f6(a7) {
FuzzerInjectionPoint(5);
    function F8(a10, a11, a12) {
FuzzerInjectionPoint(6);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
        try { a11(); } catch (e) {}
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v14 = new F8(a7, F8, f1);
FuzzerInjectionPoint(10);
    let v15;
FuzzerInjectionPoint(11);
    try { v15 = v14.constructor(1000000000.0, f1); } catch (e) {}
FuzzerInjectionPoint(12);
    return v15;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f6();
FuzzerInjectionPoint(15);
const v17 = f6();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(17);
f6(v17);
FuzzerInjectionPoint(18);