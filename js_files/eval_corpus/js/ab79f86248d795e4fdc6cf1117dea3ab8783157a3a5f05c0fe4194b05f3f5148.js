
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = /Qh[xyz]\p{Nd}/musgy.constructor.leftContext;
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    return a5;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(6);
    function F10(a12) {
FuzzerInjectionPoint(7);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
        Number.parseInt(a12);
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v15 = new F10(v2);
FuzzerInjectionPoint(11);
    try { a8(); } catch (e) {}
FuzzerInjectionPoint(12);
    return v15;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f6(f3, f6);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(16);
f6();
FuzzerInjectionPoint(17);