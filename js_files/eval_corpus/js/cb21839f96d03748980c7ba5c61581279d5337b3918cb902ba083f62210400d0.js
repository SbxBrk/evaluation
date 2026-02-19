
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v7 = -("pop").__proto__.length;
FuzzerInjectionPoint(3);
    v7++;
FuzzerInjectionPoint(4);
    class C9 {

    }
FuzzerInjectionPoint(6);
    function f10() {
FuzzerInjectionPoint(7);
        return a2;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f10(v7);
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v12 = f0(f0, f0, f0);
FuzzerInjectionPoint(12);
const v13 = f0();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0(v13, v12, f0);