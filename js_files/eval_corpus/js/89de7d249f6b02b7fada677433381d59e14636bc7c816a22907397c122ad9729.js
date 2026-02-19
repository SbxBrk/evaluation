
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    function f3(a4, a5, a6, a7) {
FuzzerInjectionPoint(6);
        a5.arguments = a5;
FuzzerInjectionPoint(7);
        a6 * a6;
FuzzerInjectionPoint(8);
        a4.toString = f3;
FuzzerInjectionPoint(9);
        const v9 = a6 <= a6;
FuzzerInjectionPoint(10);
        v9 || v9;
FuzzerInjectionPoint(11);
        a7 === a7;
FuzzerInjectionPoint(12);
        a4 < a4;
FuzzerInjectionPoint(13);
        return a7;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    let v13;
FuzzerInjectionPoint(16);
    try { v13 = f3(F0, f3, F0, f2); } catch (e) {}
FuzzerInjectionPoint(17);
    try { f3(f3, f3); } catch (e) {}
FuzzerInjectionPoint(18);
    return v13;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f2();
FuzzerInjectionPoint(21);
f2();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(23);
f2();
FuzzerInjectionPoint(24);