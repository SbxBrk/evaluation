
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        class C3 {

        }
FuzzerInjectionPoint(5);
        for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(6);
            C3 ^ (v4 >= -9.906842365409663e+307);
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        return f1;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(11);
    return f2();
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
f1();