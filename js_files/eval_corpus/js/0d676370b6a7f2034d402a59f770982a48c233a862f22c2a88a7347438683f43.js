
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    m(a3) {
FuzzerInjectionPoint(3);
        Object.defineProperty(this, 230, { writable: true, enumerable: true, value: a3 %= -1000000.0 });
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
const v4 = new C1();
FuzzerInjectionPoint(7);
function F5(a7, a8) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    class C9 {

    }
FuzzerInjectionPoint(11);
    function f10(a11) {
FuzzerInjectionPoint(12);
        try { v4.m(this); } catch (e) {}
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    C9[Symbol.toPrimitive] = f10;
FuzzerInjectionPoint(15);
    const t14 = ("dNd").constructor;
FuzzerInjectionPoint(16);
    t14(C9);
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
function f18() {
FuzzerInjectionPoint(19);
    return Reflect.construct(F5, [Reflect,Reflect,Reflect,Reflect,Reflect]);
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f18();
FuzzerInjectionPoint(22);
f18();