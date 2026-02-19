
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4) {
FuzzerInjectionPoint(2);
    const v5 = new Map(a4);
FuzzerInjectionPoint(3);
    const v6 = v5.set(f3);
FuzzerInjectionPoint(4);
    const v7 = v6.set(2433);
FuzzerInjectionPoint(5);
    v6.set();
FuzzerInjectionPoint(6);
    v6.set(v6).set(0.21056648112291543);
FuzzerInjectionPoint(7);
    return v7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
let v15 = 4294967296;
FuzzerInjectionPoint(11);
function F16(a18, a19, a20, a21) {
FuzzerInjectionPoint(12);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
    a20++;
FuzzerInjectionPoint(14);
    a20++;
FuzzerInjectionPoint(15);
    try { new a18(4096, this, a20, a20); } catch (e) {}
FuzzerInjectionPoint(16);
    ("undefined").constructor.fromCharCode(1, v15, F16, a21, a20).localeCompare(268435456, 1);
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
function f30(a31, a32) {
FuzzerInjectionPoint(19);
    return 3953;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
F16.toString = f30;
FuzzerInjectionPoint(22);
v15 = 3953;
FuzzerInjectionPoint(23);
new F16(F16, 268435456, 3953);
FuzzerInjectionPoint(24);