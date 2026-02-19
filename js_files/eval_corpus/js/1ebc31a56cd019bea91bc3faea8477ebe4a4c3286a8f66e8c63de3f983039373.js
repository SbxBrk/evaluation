
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
    let v3 = {};
FuzzerInjectionPoint(6);
    function f5(a6, a7) {
FuzzerInjectionPoint(7);
        return { ...v2 };
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    v2[127] %= Math;
FuzzerInjectionPoint(10);
    [v3,v3,C0] = v2;
FuzzerInjectionPoint(11);
    return Math;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(16);
f1();