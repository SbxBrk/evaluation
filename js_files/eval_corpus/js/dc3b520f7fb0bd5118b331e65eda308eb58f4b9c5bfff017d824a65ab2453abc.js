
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f5(a6) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    const v7 = [14,268435456,9007199254740991,-2147483647,-256,9];
FuzzerInjectionPoint(5);
    let v8;
FuzzerInjectionPoint(6);
    try { v8 = v7.find(a2); } catch (e) {}
FuzzerInjectionPoint(7);
    Array().map(f5);
FuzzerInjectionPoint(8);
    class C11 {

    }
FuzzerInjectionPoint(10);
    C11.a = f0;
FuzzerInjectionPoint(11);
    C11.a = C11;
FuzzerInjectionPoint(12);
    return v8;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
class C12 extends f0 {

}
FuzzerInjectionPoint(16);
new C12();
FuzzerInjectionPoint(17);
new C12();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();