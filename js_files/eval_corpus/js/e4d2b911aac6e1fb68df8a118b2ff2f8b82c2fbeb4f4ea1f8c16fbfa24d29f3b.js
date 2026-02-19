
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        return ("pop").__proto__.length;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    -f4();
FuzzerInjectionPoint(6);
    class C10 {

    }
FuzzerInjectionPoint(8);
    return a2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v11 = f0(f0, f0, f0);
FuzzerInjectionPoint(11);
const v12 = f0(v11, v11, v11);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0(v11, v11, v12);