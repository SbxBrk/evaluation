
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    function F5(a7, a8, a9, a10) {
FuzzerInjectionPoint(5);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
        try { new a7(a9, Int8Array); } catch (e) {}
FuzzerInjectionPoint(7);
        try { a8.apply(a8, 3); } catch (e) {}
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    new F5(F5, F5);
FuzzerInjectionPoint(10);
    const v14 = new F5(Int8Array, f2);
FuzzerInjectionPoint(11);
    const v15 = v14.constructor;
FuzzerInjectionPoint(12);
    new v15(C1, v14);
FuzzerInjectionPoint(13);
    return v15;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f2(f2());
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(17);
f2();