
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
    Object.defineProperty(C7, "h", { writable: true, enumerable: true, value: a5 });
FuzzerInjectionPoint(6);
    const v9 = new Proxy(C7, Reflect);
FuzzerInjectionPoint(7);
    v9.h = Float64Array;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F2();