
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = gc(C0);
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    class C4 {

    }
FuzzerInjectionPoint(7);
    class C5 extends C4 {

    }
FuzzerInjectionPoint(9);
    function f6(a7, a8) {
FuzzerInjectionPoint(10);
        const v9 = { __proto__: C4, [a7]: C4 };
FuzzerInjectionPoint(11);
        try { v9.toString(); } catch (e) {}
FuzzerInjectionPoint(12);
        return v9;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const v11 = f6(C5);
FuzzerInjectionPoint(15);
    f6(gc, v2);
FuzzerInjectionPoint(16);
    %OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(17);
    f6(C4);
FuzzerInjectionPoint(18);
    return v11;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f3();
FuzzerInjectionPoint(21);
f3();