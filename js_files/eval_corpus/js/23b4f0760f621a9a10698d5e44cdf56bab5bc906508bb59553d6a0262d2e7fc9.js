
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
        1073741823 in this;
FuzzerInjectionPoint(4);
        const v8 = new Proxy(a4, {});
FuzzerInjectionPoint(5);
        try { new v8(); } catch (e) {}
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
new C1(1073741823, C1);
FuzzerInjectionPoint(9);
function f11() {
FuzzerInjectionPoint(10);
    const v14 = [536870912,4] >> 45324;
FuzzerInjectionPoint(11);
    v14 << v14;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f11();
FuzzerInjectionPoint(14);
f11();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(16);
f11();