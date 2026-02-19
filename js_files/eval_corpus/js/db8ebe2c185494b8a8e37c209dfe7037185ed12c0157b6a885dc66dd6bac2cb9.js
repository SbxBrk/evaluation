
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v6 = a4 ?? f2;
FuzzerInjectionPoint(3);
    (a4 ?? v6).prototype;
FuzzerInjectionPoint(4);
    v6 != 10;
FuzzerInjectionPoint(5);
    const v11 = Uint16Array.length;
FuzzerInjectionPoint(6);
    const v12 = v11 + v11;
FuzzerInjectionPoint(7);
    v12 + v12;
FuzzerInjectionPoint(8);
    class C15 {

        static [512] = 16;

    }
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(15);
f2();