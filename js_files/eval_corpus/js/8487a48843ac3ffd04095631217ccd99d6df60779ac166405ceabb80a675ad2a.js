
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    C0[a2] <<= ~a2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(7);
    ([1000000000.0,-8.65783060014114,-2.0,0.9732426560104497,-4.0,-0.0,-736849.888382083,282.4177360548467,-4.0,1000000000000.0]).reduceRight(f1);
FuzzerInjectionPoint(8);
    return f5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v11 = f5();
FuzzerInjectionPoint(11);
f5();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(13);
f5(f5, C0, v11);