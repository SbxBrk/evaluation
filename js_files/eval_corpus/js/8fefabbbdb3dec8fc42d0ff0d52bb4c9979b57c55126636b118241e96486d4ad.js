
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    return 1628;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
let v5 = 4294967296;
FuzzerInjectionPoint(7);
function F6(a8, a9, a10, a11) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    a8.valueOf = f3;
FuzzerInjectionPoint(10);
    ("undefined").constructor.fromCharCode(a10, v5, F6, a11, v5).localeCompare();
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
v5 = 3953;
FuzzerInjectionPoint(13);
const v16 = new F6(F6);
FuzzerInjectionPoint(14);
const t13 = v16.constructor;
FuzzerInjectionPoint(15);
new t13(C1, F6, F6, 56249);