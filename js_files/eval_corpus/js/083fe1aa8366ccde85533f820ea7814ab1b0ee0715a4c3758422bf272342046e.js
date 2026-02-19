
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = 3953;
FuzzerInjectionPoint(2);
v2++;
FuzzerInjectionPoint(3);
let v4 = 4294967296;
FuzzerInjectionPoint(4);
function F5(a7, a8, a9, a10) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    a9--;
FuzzerInjectionPoint(7);
    try { new a7(4096, this, a9, a9); } catch (e) {}
FuzzerInjectionPoint(8);
    const v15 = ("undefined").constructor;
FuzzerInjectionPoint(9);
    const v16 = v15.fromCharCode(1, v4, F5, a10, v15);
FuzzerInjectionPoint(10);
    v16.localeCompare(1, a10, v16);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
function f18(a19, a20) {
FuzzerInjectionPoint(13);
    return v2;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
F5.toString = f18;
FuzzerInjectionPoint(16);
v4 = v2;
FuzzerInjectionPoint(17);
new F5(F5, 257, v2);
FuzzerInjectionPoint(18);