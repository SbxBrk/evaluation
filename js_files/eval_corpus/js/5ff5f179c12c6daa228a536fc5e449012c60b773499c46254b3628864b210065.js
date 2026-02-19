
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    let v4 = ([4,-61572,9,1957989437,1073741824,128,-2]).at();
FuzzerInjectionPoint(5);
    v4--;
FuzzerInjectionPoint(6);
    const v6 = !v4;
FuzzerInjectionPoint(7);
    +C1;
FuzzerInjectionPoint(8);
    v6 ?? C1;
FuzzerInjectionPoint(9);
    return v4;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(14);
f2();