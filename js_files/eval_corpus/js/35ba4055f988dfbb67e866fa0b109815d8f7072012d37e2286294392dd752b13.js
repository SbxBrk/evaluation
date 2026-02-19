
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 4294967296;
FuzzerInjectionPoint(2);
function F2(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    a7++;
FuzzerInjectionPoint(5);
    const v11 = ("undefined").constructor;
FuzzerInjectionPoint(6);
    const v12 = v11.fromCharCode(1, v1, F2, a7, v11);
FuzzerInjectionPoint(7);
    v12.localeCompare(a4, F2, v12, 1, v11);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f14(a15, a16) {
FuzzerInjectionPoint(10);
    return 3953;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
v1 &&= 3953;
FuzzerInjectionPoint(13);
F2.toString = f14;
FuzzerInjectionPoint(14);
new F2(F2, 3953, v1, 3953);
FuzzerInjectionPoint(15);