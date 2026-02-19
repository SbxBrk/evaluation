
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return -53130;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    a5.valueOf = f1;
FuzzerInjectionPoint(7);
    ("undefined").constructor.fromCharCode(a7, 4294967296, F3)[2];
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F3(F3);
FuzzerInjectionPoint(10);