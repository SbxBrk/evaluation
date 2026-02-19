
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1() {
FuzzerInjectionPoint(5);
    function f2() {
FuzzerInjectionPoint(6);
        for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(7);
            f0.prototype = f0;
FuzzerInjectionPoint(8);
            f0.prototype;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        return f0;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(13);
    return f2();
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);