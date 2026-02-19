
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C1 extends f0 {

}
FuzzerInjectionPoint(6);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(7);
    const v6 = ~a3;
FuzzerInjectionPoint(8);
    C1++;
FuzzerInjectionPoint(9);
    return v6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v8 = f2();
FuzzerInjectionPoint(12);
f2(v8, v8, v8);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
f2();