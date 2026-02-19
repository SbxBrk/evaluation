
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
        class C2 {

        }
FuzzerInjectionPoint(5);
        function f3() {
FuzzerInjectionPoint(6);
            return f3;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        function f4(a5) {
FuzzerInjectionPoint(9);
            const v7 = new f3(arguments, a5, C2, a5, C2, ...arguments);
FuzzerInjectionPoint(10);
            return v7;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        f4(f3);
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return f0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0();