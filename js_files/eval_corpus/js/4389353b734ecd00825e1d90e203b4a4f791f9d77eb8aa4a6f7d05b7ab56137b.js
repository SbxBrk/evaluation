
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C3 {

}
FuzzerInjectionPoint(6);
new C3();
FuzzerInjectionPoint(7);
function f5() {
FuzzerInjectionPoint(8);
    const v6 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(9);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(10);
        v6.pop();
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f5();
FuzzerInjectionPoint(14);
f5();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(16);
f5();