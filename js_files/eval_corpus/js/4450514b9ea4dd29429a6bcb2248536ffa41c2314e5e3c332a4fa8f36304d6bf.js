
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    class C3 {

    }
FuzzerInjectionPoint(4);
    const v5 = new FinalizationRegistry(Date);
FuzzerInjectionPoint(5);
    v5.register(C3);
FuzzerInjectionPoint(6);
    function f7(a8, a9) {
FuzzerInjectionPoint(7);
        v5.unregister(a9);
FuzzerInjectionPoint(8);
        return f7;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    function f11(a12) {
FuzzerInjectionPoint(11);
        return f0;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    Object.defineProperty(this, this, { configurable: true, get: f11 });
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0(f0);
FuzzerInjectionPoint(16);
const v15 = new f0(f0);
FuzzerInjectionPoint(17);
v15.constructor;
FuzzerInjectionPoint(18);
gc();