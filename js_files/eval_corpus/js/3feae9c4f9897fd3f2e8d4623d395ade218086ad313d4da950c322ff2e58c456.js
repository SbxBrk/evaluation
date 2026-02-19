
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    const v3 = C0 == [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
    v3 && v3;
FuzzerInjectionPoint(6);
    let v5 = -2.220446049250313e-16;
FuzzerInjectionPoint(7);
    class C6 {

        constructor(a8, a9) {
FuzzerInjectionPoint(9);
            v5 = a8;
FuzzerInjectionPoint(10);
        }

    }
FuzzerInjectionPoint(12);
    class C10 {

        static {
FuzzerInjectionPoint(14);
            super.h = C6;
FuzzerInjectionPoint(15);
        }

    }
FuzzerInjectionPoint(17);
    return C0;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);
f1();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(22);
f1();