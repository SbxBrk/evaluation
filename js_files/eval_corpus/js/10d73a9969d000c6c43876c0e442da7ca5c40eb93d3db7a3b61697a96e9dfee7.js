
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    let v3 = 2;
FuzzerInjectionPoint(3);
    function f4() {
FuzzerInjectionPoint(4);
        for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(5);
            v5 * v3;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        return f4;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f4();
FuzzerInjectionPoint(10);
    return v3 = 10000;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1(f1());
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
f1(f1);
FuzzerInjectionPoint(15);