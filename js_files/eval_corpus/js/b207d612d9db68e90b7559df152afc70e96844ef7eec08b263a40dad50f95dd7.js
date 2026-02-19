
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [f1,f1];
FuzzerInjectionPoint(3);
    v2.pop();
FuzzerInjectionPoint(4);
    return v2.push(3272);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C5 extends f1 {

}
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(11);
new C5();