
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    return 1628;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
let v6 = 4294967296;
FuzzerInjectionPoint(5);
function F7(a9, a10, a11, a12) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    try { new a9(4096, this, a11, a11); } catch (e) {}
FuzzerInjectionPoint(8);
    const v16 = ("undefined").constructor.fromCharCode(a12, v6, F7, a12, 17456);
FuzzerInjectionPoint(9);
    v16.normalize().localeCompare(v16);
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
F7.toString = f2;
FuzzerInjectionPoint(12);
v6 = 3953;
FuzzerInjectionPoint(13);
new F7(F7, -65535, 3953);
FuzzerInjectionPoint(14);