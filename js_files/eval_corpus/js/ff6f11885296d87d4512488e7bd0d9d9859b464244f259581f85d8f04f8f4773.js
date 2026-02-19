
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v5 = -([0.1545548623775268,Infinity]).pop();
FuzzerInjectionPoint(3);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(4);
    return [512,v5];
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1(512);
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);