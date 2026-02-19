
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -64366;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    return v0 & !a3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(7);
    ([1000000000.0,-8.65783060014114,-2.0,0.9732426560104497,-4.0,-0.0,-736849.888382083,282.4177360548467,-4.0,1000000000000.0]).reduceRight(f2);
FuzzerInjectionPoint(8);
    return f2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f7(f7(), f2, v0);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(12);
f7(v0, v0, f2);
FuzzerInjectionPoint(13);