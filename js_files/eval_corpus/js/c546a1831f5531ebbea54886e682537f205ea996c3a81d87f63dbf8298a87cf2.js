
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
class C2 extends C1 {

    static n(a4, a5) {
FuzzerInjectionPoint(5);
        (-703808212n) ** 16;
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
function f8(a9, a10) {
FuzzerInjectionPoint(9);
    const v12 = ({ e: C2 }).e;
FuzzerInjectionPoint(10);
    try { v12.n(v12, C1, a10, 16, C1); } catch (e) {}
FuzzerInjectionPoint(11);
    return v12;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f8();
FuzzerInjectionPoint(14);
f8(C1, 16);
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(16);
f8(C1, f8);