
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 extends C0 {

    constructor(a3, a4) {
FuzzerInjectionPoint(5);
        const v6 = new Date();
FuzzerInjectionPoint(6);
        v6.b;
FuzzerInjectionPoint(7);
        return v6;
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
function f8(a9, a10) {
FuzzerInjectionPoint(11);
    const v12 = ({ e: C1 }).e;
FuzzerInjectionPoint(12);
    new v12(a10, a10, a9, v12);
FuzzerInjectionPoint(13);
    return a9;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f8(C0, C1);
FuzzerInjectionPoint(16);
f8();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(18);
f8();