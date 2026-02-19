
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = 4294967296;
FuzzerInjectionPoint(2);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    ("undefined").constructor.fromCharCode(1, v2, F3, a8).localeCompare();
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f14(a15, a16) {
FuzzerInjectionPoint(7);
    return 3953;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
F3.toString = f14;
FuzzerInjectionPoint(10);
v2 = 3953;
FuzzerInjectionPoint(11);
new F3(F3, 257, 3953, 257);
FuzzerInjectionPoint(12);