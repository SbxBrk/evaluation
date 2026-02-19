
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    let v3 = 0;
FuzzerInjectionPoint(3);
    do {
FuzzerInjectionPoint(4);
        -663532.7850352083 instanceof SharedArrayBuffer;
FuzzerInjectionPoint(5);
        v3++;
FuzzerInjectionPoint(6);
    } while (v3 < 6)
FuzzerInjectionPoint(7);
    return f1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);