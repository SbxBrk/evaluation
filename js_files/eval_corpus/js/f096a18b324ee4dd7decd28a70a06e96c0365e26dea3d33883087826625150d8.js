
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [536870912,4];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        v2 % v2;
FuzzerInjectionPoint(5);
        const v6 = Math.ceil(!v2);
FuzzerInjectionPoint(6);
        try { BigUint64Array(v2, v6, v0); } catch (e) {}
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    class C9 {

    }
FuzzerInjectionPoint(10);
    function f10(a11, a12) {
FuzzerInjectionPoint(11);
        a12(C9);
FuzzerInjectionPoint(12);
        return v0;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return f1;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(19);
f1();