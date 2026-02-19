
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    let v5 = 1024;
FuzzerInjectionPoint(3);
    const v7 = ("symbol").codePointAt("symbol");
FuzzerInjectionPoint(4);
    "p" + v5;
FuzzerInjectionPoint(5);
    v5--;
FuzzerInjectionPoint(6);
    function f11(a12) {
FuzzerInjectionPoint(7);
        return v5;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    class C14 {

        static [512] = 16;

    }
FuzzerInjectionPoint(12);
    return v7;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1(f1, 512, f1());
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(16);
f1();