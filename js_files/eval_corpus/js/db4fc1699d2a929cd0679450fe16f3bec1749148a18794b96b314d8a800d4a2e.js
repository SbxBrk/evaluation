
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    let v5 = 1e-15;
FuzzerInjectionPoint(3);
    function* f8(a9, a10, a11, a12) {
FuzzerInjectionPoint(4);
        v5 = 0.1448691127490499;
FuzzerInjectionPoint(5);
        yield 90;
FuzzerInjectionPoint(6);
        yield 8.862371043647107e+307;
FuzzerInjectionPoint(7);
        return 8.862371043647107e+307;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    %OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(10);
    f8();
FuzzerInjectionPoint(11);
    return f1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);