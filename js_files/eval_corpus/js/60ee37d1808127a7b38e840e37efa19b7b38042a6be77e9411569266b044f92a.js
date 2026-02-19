
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    a2[5];
FuzzerInjectionPoint(3);
    const v5 = ~a3;
FuzzerInjectionPoint(4);
    const v6 = {};
FuzzerInjectionPoint(5);
    -64366 ^ v5;
FuzzerInjectionPoint(6);
    return v6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(9);
    const v12 = [1000000000.0,-8.65783060014114,-2.0,0.9732426560104497,-4.0,-0.0,-736849.888382083,282.4177360548467,-4.0,1000000000000.0];
FuzzerInjectionPoint(10);
    v12.reduceRight(f1, v12);
FuzzerInjectionPoint(11);
    return a9;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f8();
FuzzerInjectionPoint(14);
const v15 = f8();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(16);
f8(f8, -64366, v15);
FuzzerInjectionPoint(17);