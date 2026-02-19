
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    return 1628;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F5(a7, a8, a9, a10) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    a7.valueOf = f2;
FuzzerInjectionPoint(7);
    ("undefined").constructor.fromCharCode(1, 2147483649, F5, a10, a9).localeCompare();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v16 = new F5(F5);
FuzzerInjectionPoint(10);
const v17 = v16.constructor;
FuzzerInjectionPoint(11);
new v17(Uint8Array, v17, Uint8Array, 3953);
FuzzerInjectionPoint(12);