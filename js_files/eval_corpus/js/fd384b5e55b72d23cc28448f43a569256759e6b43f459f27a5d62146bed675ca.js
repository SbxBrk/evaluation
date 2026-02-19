
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 512;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
let v4 = 9007199254740990;
FuzzerInjectionPoint(5);
function F5(a7, a8, a9, a10) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    ("undefined").constructor.fromCharCode(a10, v4, F5, a10).localeCompare();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
F5.toString = f1;
FuzzerInjectionPoint(10);
v4 = 3953;
FuzzerInjectionPoint(11);
new F5(F5, -65535, 3953, 3953);
FuzzerInjectionPoint(12);