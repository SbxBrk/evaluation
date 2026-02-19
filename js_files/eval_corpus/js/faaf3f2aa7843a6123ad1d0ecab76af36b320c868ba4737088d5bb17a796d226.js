
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F7(a9, a10, a11, a12) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    a11++;
FuzzerInjectionPoint(7);
    const v14 = a11++;
FuzzerInjectionPoint(8);
    let v15 = -536870912;
FuzzerInjectionPoint(9);
    v15--;
FuzzerInjectionPoint(10);
    ("pv").constructor.fromCharCode(v15, 4294967296, F7, a12, a11, f0, v14).normalize();
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
new F7(F7, 268435456, 3953);
FuzzerInjectionPoint(13);