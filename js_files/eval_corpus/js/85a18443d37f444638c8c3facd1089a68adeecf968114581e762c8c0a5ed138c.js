
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 1628;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
let v4 = 2147483649;
FuzzerInjectionPoint(5);
function F5(a7, a8, a9, a10) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    a7.valueOf = f1;
FuzzerInjectionPoint(8);
    a9++;
FuzzerInjectionPoint(9);
    ("undefined").constructor.fromCharCode(1, v4, F5, a10, a9).localeCompare();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
v4 = 3953;
FuzzerInjectionPoint(12);
const v17 = new F5(F5);
FuzzerInjectionPoint(13);
const t12 = v17.constructor;
FuzzerInjectionPoint(14);
new t12(v17, 268435456, v17, v17);
FuzzerInjectionPoint(15);