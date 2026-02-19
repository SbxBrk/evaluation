
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5, a6, a7) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v11 = ("undefined").constructor.fromCharCode(1, 4294967296, F2, a7);
FuzzerInjectionPoint(4);
    v11.localeCompare(4294967296, a6, v11, v11);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f13(a14, a15) {
FuzzerInjectionPoint(7);
    return 3953;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
F2.toString = f13;
FuzzerInjectionPoint(10);
const v16 = new F2();
FuzzerInjectionPoint(11);
const t10 = v16.constructor;
FuzzerInjectionPoint(12);
new t10(3953, v16, 3953, 3953);
FuzzerInjectionPoint(13);