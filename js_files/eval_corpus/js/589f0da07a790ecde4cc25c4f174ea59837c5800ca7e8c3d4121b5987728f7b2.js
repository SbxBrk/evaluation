
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C2 extends C0 {

}
FuzzerInjectionPoint(5);
const v3 = C2.bind(null);
FuzzerInjectionPoint(6);
function f4(a5, a6) {
FuzzerInjectionPoint(7);
    try { v3(null); } catch (e) {}
FuzzerInjectionPoint(8);
    return f4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f4();
FuzzerInjectionPoint(11);
f4(null, f4);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(13);
f4(v3, C0);