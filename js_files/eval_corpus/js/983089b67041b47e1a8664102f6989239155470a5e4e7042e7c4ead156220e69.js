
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
    a7++;
FuzzerInjectionPoint(6);
    const v12 = ("undefined").constructor;
FuzzerInjectionPoint(7);
    const v13 = v12.fromCharCode(1, v1, F2, a7, v12);
FuzzerInjectionPoint(8);
    v13.localeCompare(3953, a7, a4, v13, F2);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f15(a16, a17) {
FuzzerInjectionPoint(11);
    return 3953;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
v1 &&= 3953;
FuzzerInjectionPoint(14);
F2.toString = f15;
FuzzerInjectionPoint(15);
new F2(F2, 3953, v1, 3953);
FuzzerInjectionPoint(16);