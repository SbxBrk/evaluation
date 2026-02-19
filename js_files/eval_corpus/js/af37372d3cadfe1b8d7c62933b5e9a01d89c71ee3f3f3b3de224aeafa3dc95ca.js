
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    const v3 = { a: -4294967295 };
FuzzerInjectionPoint(5);
    v3.length = v3;
FuzzerInjectionPoint(6);
    try { v3(); } catch (e) {}
FuzzerInjectionPoint(7);
    ("xvnXh")[19];
FuzzerInjectionPoint(8);
    v3.a;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();