
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        const v5 = Uint8Array.bind(Infinity);
FuzzerInjectionPoint(4);
        try { v5(); } catch (e) {}
FuzzerInjectionPoint(5);
        return f3;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v8 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(8);
    function f9(a10, a11) {
FuzzerInjectionPoint(9);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(10);
        f3();
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    v8.toString = f9;
FuzzerInjectionPoint(13);
    class C13 extends Set {

        [v8] = v8;

    }
FuzzerInjectionPoint(16);
    return f3;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
f1();