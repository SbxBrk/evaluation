
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        return f0;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    class C2 extends f1 {

    }
FuzzerInjectionPoint(7);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(8);
        const v7 = ~a4;
FuzzerInjectionPoint(9);
        C2++;
FuzzerInjectionPoint(10);
        return v7;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f3(f3());
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
const v12 = f0();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(v12);
FuzzerInjectionPoint(18);
v12();