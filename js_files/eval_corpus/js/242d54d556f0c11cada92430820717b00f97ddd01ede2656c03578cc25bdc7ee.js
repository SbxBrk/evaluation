
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    a2--;
FuzzerInjectionPoint(5);
    let v5 = ~a2;
FuzzerInjectionPoint(6);
    v5--;
FuzzerInjectionPoint(7);
    C0[a2] <<= v5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(10);
    ([1000000000.0,-8.65783060014114,-2.0,0.9732426560104497,-4.0,-0.0,-736849.888382083,282.4177360548467,-4.0,1000000000000.0]).reduceRight(f1);
FuzzerInjectionPoint(11);
    return f7;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v13 = f7();
FuzzerInjectionPoint(14);
v13(f7, f7, v13);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(16);
f7();