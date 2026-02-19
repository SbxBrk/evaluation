
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        class C6 {

            #c = -5.778519726857723;

        }
FuzzerInjectionPoint(6);
        return -5.778519726857723;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f4();
FuzzerInjectionPoint(9);
    a1 ?? a1;
FuzzerInjectionPoint(10);
    const v9 = a3 ?? a3;
FuzzerInjectionPoint(11);
    v9 ?? v9;
FuzzerInjectionPoint(12);
    function f11(a12, a13, a14) {
FuzzerInjectionPoint(13);
        return v9 ?? a12;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f11.length = f11;
FuzzerInjectionPoint(16);
    return a3;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f0(f0(f0, f0, f0), f0, f0);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(20);
f0();