
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    class C6 {

    }
FuzzerInjectionPoint(5);
    const v8 = new Proxy(C6, Reflect);
FuzzerInjectionPoint(6);
    function f9() {
FuzzerInjectionPoint(7);
        return Reflect;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    function f10(a11) {
FuzzerInjectionPoint(10);
        return a4;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    Object.defineProperty(v8, "h", { enumerable: true, get: f9, set: f10 });
FuzzerInjectionPoint(13);
    v8.h = v8;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
new F1(Reflect, Reflect, F1);