
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    class C2 {

    }
FuzzerInjectionPoint(4);
    function f3(a4, a5) {
FuzzerInjectionPoint(5);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(6);
            function f7() {
FuzzerInjectionPoint(7);
                for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(8);
                }
FuzzerInjectionPoint(9);
                return C2;
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            f7();
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        a4[16] = a4;
FuzzerInjectionPoint(14);
        return a5;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    return f3(C2);
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v11 = f0();
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(21);
f0(v11);