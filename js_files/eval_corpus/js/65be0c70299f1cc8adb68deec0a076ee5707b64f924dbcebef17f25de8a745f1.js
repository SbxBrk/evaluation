
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    -268435456 != -268435456;
FuzzerInjectionPoint(3);
    const v5 = { f: -268435456, b: "resizable" };
FuzzerInjectionPoint(4);
    v5.f;
FuzzerInjectionPoint(5);
    return v5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);
class C9 extends f0 {

    b;

    #g;

}
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(14);
new C9();
FuzzerInjectionPoint(15);
class C14 extends Date().constructor {

}