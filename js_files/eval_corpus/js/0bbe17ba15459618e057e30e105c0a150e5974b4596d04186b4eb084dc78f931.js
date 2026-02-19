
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
    v2 ?? v2;
FuzzerInjectionPoint(6);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(7);
        const v5 = v2[v4];
FuzzerInjectionPoint(8);
        v5 ^ v5;
FuzzerInjectionPoint(9);
        v5 * v5;
FuzzerInjectionPoint(10);
    }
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