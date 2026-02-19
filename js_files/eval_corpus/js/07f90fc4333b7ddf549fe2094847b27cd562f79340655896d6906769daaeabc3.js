
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    class C7 {

    }
FuzzerInjectionPoint(5);
    const v9 = new Proxy(C7, Reflect);
FuzzerInjectionPoint(6);
    v9.h = 255;
FuzzerInjectionPoint(7);
    v9.h = v9;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F2();