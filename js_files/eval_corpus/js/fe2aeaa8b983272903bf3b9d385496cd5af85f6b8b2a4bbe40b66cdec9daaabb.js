
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2(a3) {
FuzzerInjectionPoint(3);
        return a3;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v4 = f2.length;
FuzzerInjectionPoint(6);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(7);
        return a7;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v9 = Array(v4);
FuzzerInjectionPoint(10);
    class C10 {

        constructor(a12, a13) {
FuzzerInjectionPoint(12);
            v9["getUTCHours"]("getUTCHours", f5);
FuzzerInjectionPoint(13);
        }

    }
FuzzerInjectionPoint(15);
    return v4;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(20);
f1();