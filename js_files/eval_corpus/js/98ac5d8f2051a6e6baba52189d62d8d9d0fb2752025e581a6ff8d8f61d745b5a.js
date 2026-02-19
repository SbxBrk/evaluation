
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function F5(a7) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
        try { this(); } catch (e) {}
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    new F5();
FuzzerInjectionPoint(7);
    new F5();
FuzzerInjectionPoint(8);
    const v12 = new Set();
FuzzerInjectionPoint(9);
    v12.values();
FuzzerInjectionPoint(10);
    function f14() {
FuzzerInjectionPoint(11);
        return 1;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f14.prototype = f14;
FuzzerInjectionPoint(14);
    class C15 extends f14 {

    }
FuzzerInjectionPoint(16);
    const v16 = new C15();
FuzzerInjectionPoint(17);
    try { v16.bind(); } catch (e) {}
FuzzerInjectionPoint(18);
    try { Uint32Array.toSorted(); } catch (e) {}
FuzzerInjectionPoint(19);
    "p" + 1;
FuzzerInjectionPoint(20);
    return f1;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const v22 = f1(1, f1, f1);
FuzzerInjectionPoint(23);
const v23 = f1();
FuzzerInjectionPoint(24);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(25);
f1(v22, v22, v23);