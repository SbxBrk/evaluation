
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f5() {
FuzzerInjectionPoint(3);
        const v6 = [2.220446049250313e-16,-1.0];
FuzzerInjectionPoint(4);
        try { v6.every(Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(5);
        return f5;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v8 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(8);
    function f9(a10, a11) {
FuzzerInjectionPoint(9);
        %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(10);
        f5();
FuzzerInjectionPoint(11);
        return a10;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    v8.toString = f9;
FuzzerInjectionPoint(14);
    class C13 extends Set {

        [v8] = v8;

    }
FuzzerInjectionPoint(17);
    return f9;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
f0();