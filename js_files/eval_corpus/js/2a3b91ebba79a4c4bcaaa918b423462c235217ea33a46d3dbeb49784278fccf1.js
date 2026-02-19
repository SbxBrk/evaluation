
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3, a4) {
FuzzerInjectionPoint(5);
    return ("63515").constructor.fromCodePoint("63515");
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(f1, "toString", { writable: true, configurable: true, value: f2 });
FuzzerInjectionPoint(8);
function F8(a10) {
FuzzerInjectionPoint(9);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
    a10.localeCompare(f1);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
new F8("f");
FuzzerInjectionPoint(13);