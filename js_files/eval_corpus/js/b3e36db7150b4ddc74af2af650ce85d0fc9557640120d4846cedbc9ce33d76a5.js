
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return -9797;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    a5[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(7);
    ("undefined").constructor.fromCharCode(1, 2393, F3, a8).normalize().normalize();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F3(F3);
FuzzerInjectionPoint(10);