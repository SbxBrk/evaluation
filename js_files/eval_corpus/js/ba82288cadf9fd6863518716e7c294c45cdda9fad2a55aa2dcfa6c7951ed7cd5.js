
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    const v3 = ([4,-61572,9,1957989437,1073741824,128,-2]).at();
FuzzerInjectionPoint(5);
    v3 / v3;
FuzzerInjectionPoint(6);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(7);
        typeof C0;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return v3;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();