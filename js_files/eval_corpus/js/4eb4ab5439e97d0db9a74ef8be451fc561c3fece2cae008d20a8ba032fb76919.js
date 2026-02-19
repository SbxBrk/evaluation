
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
    let v13;
FuzzerInjectionPoint(10);
    try { v13 = new a8(4096, this, a10, 1628); } catch (e) {}
FuzzerInjectionPoint(11);
    const v17 = ("undefined").constructor.fromCharCode(1, v5, F6, a11, a10);
FuzzerInjectionPoint(12);
    v17.localeCompare(1628, 4096, v17, v13, v17);
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
v5 = 3953;
FuzzerInjectionPoint(15);
new F6(F6, 268435456, 3953);
FuzzerInjectionPoint(16);