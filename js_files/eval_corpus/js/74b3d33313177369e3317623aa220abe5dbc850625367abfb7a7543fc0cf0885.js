
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C2 {

}
FuzzerInjectionPoint(6);
function f3(a4, a5) {
FuzzerInjectionPoint(7);
    try { a5.apply(C2, F0); } catch (e) {}
FuzzerInjectionPoint(8);
    a5.length = a5;
FuzzerInjectionPoint(9);
    const v7 = a5[2147483647];
FuzzerInjectionPoint(10);
    v7 ?? v7;
FuzzerInjectionPoint(11);
    return v7;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f3(C2, C2);
FuzzerInjectionPoint(14);
class C10 {

    constructor(a12, a13) {
FuzzerInjectionPoint(16);
        try { this.e(); } catch (e) {}
FuzzerInjectionPoint(17);
        this.e(a12, this);
FuzzerInjectionPoint(18);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(19);
    }

    e = f3;

}
FuzzerInjectionPoint(22);
const v16 = new C10();
FuzzerInjectionPoint(23);
try { v16.e(); } catch (e) {}