
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2(a3) {
FuzzerInjectionPoint(3);
        return f2;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(6);
        f2 * 23588;
FuzzerInjectionPoint(7);
        return a6;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v10 = f4();
FuzzerInjectionPoint(10);
    function f11() {
FuzzerInjectionPoint(11);
        return WeakSet;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const v12 = [v10,v10,v10,v10];
FuzzerInjectionPoint(14);
    class C13 extends WeakSet {

        static 268435441 = v12;

        get h() {
FuzzerInjectionPoint(17);
            f11();
FuzzerInjectionPoint(18);
        }

    }
FuzzerInjectionPoint(20);
    return v12;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f1();
FuzzerInjectionPoint(23);
f1();
FuzzerInjectionPoint(24);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(25);
f1();