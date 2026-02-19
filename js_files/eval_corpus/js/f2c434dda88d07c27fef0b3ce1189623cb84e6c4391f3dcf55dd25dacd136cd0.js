
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    class C2 {

    }
FuzzerInjectionPoint(4);
    const v3 = new C2();
FuzzerInjectionPoint(5);
    const t4 = v3.constructor;
FuzzerInjectionPoint(6);
    new t4();
FuzzerInjectionPoint(7);
    v3.d = Date;
FuzzerInjectionPoint(8);
    class C6 {

    }
FuzzerInjectionPoint(10);
    C6.d = C6;
FuzzerInjectionPoint(11);
    function f7(a8, a9) {
FuzzerInjectionPoint(12);
        return v3;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(18);
f1();