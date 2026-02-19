
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return -64366 ^ ~a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(5);
    ([1000000000.0,-8.65783060014114,-2.0,0.9732426560104497,-4.0,-0.0,-736849.888382083,282.4177360548467,-4.0,1000000000000.0]).reduceRight(f1);
FuzzerInjectionPoint(6);
    return a7;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f6(-64366, f1, f6);
FuzzerInjectionPoint(9);
f6();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(11);
f6();
FuzzerInjectionPoint(12);