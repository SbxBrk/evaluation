
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    #h;

    static 10 = 12;

}
FuzzerInjectionPoint(5);
const v2 = {};
FuzzerInjectionPoint(6);
class C4 {

    constructor(a6, a7) {
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
function f8() {
FuzzerInjectionPoint(11);
    const v10 = [536870912,4];
FuzzerInjectionPoint(12);
    try { Math(); } catch (e) {}
FuzzerInjectionPoint(13);
    const v13 = Math.expm1(-4294967295);
FuzzerInjectionPoint(14);
    v13 - v13;
FuzzerInjectionPoint(15);
    Math.log2(v10);
FuzzerInjectionPoint(16);
    return v13;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f8();
FuzzerInjectionPoint(19);
f8();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(21);
f8();