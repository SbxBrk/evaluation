
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    class C2 {

    }
FuzzerInjectionPoint(4);
    const v3 = new C2();
FuzzerInjectionPoint(5);
    v3.g = v3;
FuzzerInjectionPoint(6);
    const v4 = new C2();
FuzzerInjectionPoint(7);
    const v5 = new C2();
FuzzerInjectionPoint(8);
    function f6(a7, a8) {
FuzzerInjectionPoint(9);
        a7[16] = a7;
FuzzerInjectionPoint(10);
        a8[16] = a8;
FuzzerInjectionPoint(11);
        a7[16] = a7;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v9 = f6(v3, v5);
FuzzerInjectionPoint(14);
    f6(v4, C2);
FuzzerInjectionPoint(15);
    const v13 = {

        set e(a12) {
FuzzerInjectionPoint(17);
        },

    };
FuzzerInjectionPoint(19);
    return v9;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);
f0();
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(24);
f0();