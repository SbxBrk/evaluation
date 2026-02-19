
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1e-15;
FuzzerInjectionPoint(2);
function* f3(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
    v0 = 0.1448691127490499;
FuzzerInjectionPoint(4);
    yield 90;
FuzzerInjectionPoint(5);
    return yield 8.862371043647107e+307;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f3(8.862371043647107e+307, f3, 8.862371043647107e+307, v0);
FuzzerInjectionPoint(8);
f3();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(10);
f3(v0, 8.862371043647107e+307, 8.862371043647107e+307, f3);
FuzzerInjectionPoint(11);