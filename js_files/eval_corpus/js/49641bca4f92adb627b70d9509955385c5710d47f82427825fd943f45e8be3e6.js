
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
    let v13;
FuzzerInjectionPoint(8);
    try { v13 = new a9(4096, this, a11, a11); } catch (e) {}
FuzzerInjectionPoint(9);
    const v16 = ("undefined").constructor.fromCharCode(a12, v6, F7, a12, 17456, f2, v6, v13);
FuzzerInjectionPoint(10);
    v16.normalize().localeCompare(v16);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
F7.toString = f2;
FuzzerInjectionPoint(13);
v6 = 3953;
FuzzerInjectionPoint(14);
new F7(F7, -65535, 3953);
FuzzerInjectionPoint(15);