
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(2);
    function f8() {
FuzzerInjectionPoint(3);
        const v10 = { [-663532.7850352083]: f8 };
FuzzerInjectionPoint(4);
        v10.c = v10;
FuzzerInjectionPoint(5);
        ("replace").valueOf();
FuzzerInjectionPoint(6);
        return v10;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f8();
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f4();
FuzzerInjectionPoint(11);
f4();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(13);
f4();
FuzzerInjectionPoint(14);