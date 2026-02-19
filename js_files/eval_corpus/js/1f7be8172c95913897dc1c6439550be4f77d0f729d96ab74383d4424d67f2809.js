
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    const v2 = [11,-46062,11,8402];
FuzzerInjectionPoint(5);
    v2[4] = C0;
FuzzerInjectionPoint(6);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(7);
        const v4 = v2[v3];
FuzzerInjectionPoint(8);
        v4 === v4;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f1;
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