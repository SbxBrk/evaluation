
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    const v3 = ([4,-61572,9,1957989437,1073741824,128,-2]).at(f1);
FuzzerInjectionPoint(5);
    v3 % v3;
FuzzerInjectionPoint(6);
    Math.expm1(f1);
FuzzerInjectionPoint(7);
    const v7 = !v3;
FuzzerInjectionPoint(8);
    const v8 = +C0;
FuzzerInjectionPoint(9);
    v7 ?? C0;
FuzzerInjectionPoint(10);
    return v8;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();