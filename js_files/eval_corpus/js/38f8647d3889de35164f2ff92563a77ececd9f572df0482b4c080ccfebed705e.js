
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [394871.18181044445,1.7976931348623157e+308,-2.2250738585072014e-308,0.08811347659063196,2.4839815500170577,1000000000.0];
FuzzerInjectionPoint(3);
    function f2() {
FuzzerInjectionPoint(4);
        Math.sin(v1);
FuzzerInjectionPoint(5);
        return f2;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v5 = f2();
FuzzerInjectionPoint(8);
    const v7 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(9);
    function f8(a9, a10) {
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(v5);
FuzzerInjectionPoint(11);
        v5();
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    v7.toString = f8;
FuzzerInjectionPoint(14);
    class C12 extends Set {

        [v7] = v7;

    }
FuzzerInjectionPoint(17);
    return f0;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(22);
f0();