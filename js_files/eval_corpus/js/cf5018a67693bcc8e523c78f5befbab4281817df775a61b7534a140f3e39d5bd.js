
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        const v6 = Math.acosh(129);
FuzzerInjectionPoint(4);
        v6 >> v6;
FuzzerInjectionPoint(5);
        return v6;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v9 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(8);
    function f10(a11, a12) {
FuzzerInjectionPoint(9);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(10);
        f4();
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    v9.toString = f10;
FuzzerInjectionPoint(13);
    class C14 extends Set {

        [v9] = v9;

    }
FuzzerInjectionPoint(16);
    return f4;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f0(f0, f0());