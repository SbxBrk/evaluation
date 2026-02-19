
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6, a7) {
FuzzerInjectionPoint(2);
    const v8 = { __proto__: a7, b: a7 };
FuzzerInjectionPoint(3);
    return a6;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f3(374.95754103817535, 374.95754103817535, 374.95754103817535, BigUint64Array);
FuzzerInjectionPoint(6);
f3(-2.0, 374.95754103817535, 374.95754103817535, 374.95754103817535);
FuzzerInjectionPoint(7);
f3(-1.2600473996998258e+308, -1.2600473996998258e+308, -2.0, BigUint64Array);
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);