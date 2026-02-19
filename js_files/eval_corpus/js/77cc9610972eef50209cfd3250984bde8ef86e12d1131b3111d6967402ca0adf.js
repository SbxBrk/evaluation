
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
let v1 = 1e-15;
FuzzerInjectionPoint(3);
function* f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(4);
    v1 = 0.1448691127490499;
FuzzerInjectionPoint(5);
    v0.__proto__ = a7;
FuzzerInjectionPoint(6);
    let v9 = 5;
FuzzerInjectionPoint(7);
    --v9;
FuzzerInjectionPoint(8);
    return yield 8.862371043647107e+307;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v12 = f4(f4, 0.1448691127490499, 0.1448691127490499, 8.862371043647107e+307);
FuzzerInjectionPoint(11);
f4();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(13);
f4(f4, v12, 0.1448691127490499, v1);
FuzzerInjectionPoint(14);