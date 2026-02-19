
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 1628;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
let v5 = 4294967296;
FuzzerInjectionPoint(5);
function F6(a8, a9, a10, a11) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    a8.valueOf = f1;
FuzzerInjectionPoint(8);
    a10++;
FuzzerInjectionPoint(9);
    a10++;
FuzzerInjectionPoint(10);
    try { new a8(4096, this, a10, a10); } catch (e) {}
FuzzerInjectionPoint(11);
    ("undefined").constructor.fromCharCode(1, v5, F6, a11, 4096).localeCompare();
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
v5 = 3953;
FuzzerInjectionPoint(14);
new F6(F6, 268435456, 3953);
FuzzerInjectionPoint(15);