
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 extends C0 {

}
FuzzerInjectionPoint(5);
function f2(a3, a4) {
FuzzerInjectionPoint(6);
    const v5 = !a3;
FuzzerInjectionPoint(7);
    ({ e: C1 }).e.name.substr(a3, v5);
FuzzerInjectionPoint(8);
    return C1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v10 = f2();
FuzzerInjectionPoint(11);
f2(v10, v10);
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(13);
f2(v10, C0);