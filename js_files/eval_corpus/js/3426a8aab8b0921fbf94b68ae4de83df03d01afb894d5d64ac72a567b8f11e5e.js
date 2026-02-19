
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return -660874168;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    function f9() {
FuzzerInjectionPoint(7);
        return f1;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    Object.defineProperty(a5, "toString", { configurable: true, enumerable: true, get: f9 });
FuzzerInjectionPoint(10);
    ("undefined").constructor.fromCharCode(1, 2393, F3).normalize();
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
new F3(F3);
FuzzerInjectionPoint(13);