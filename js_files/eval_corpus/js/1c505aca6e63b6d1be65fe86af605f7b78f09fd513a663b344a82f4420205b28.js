
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    return 1628;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
let v5 = 2147483649;
FuzzerInjectionPoint(5);
function F6(a8, a9, a10, a11) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    a8.valueOf = f3;
FuzzerInjectionPoint(8);
    ("undefined").constructor.fromCharCode(1, v5, F6, a11, a10).localeCompare();
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
v5 = 3953;
FuzzerInjectionPoint(11);
const v17 = new F6(F6);
FuzzerInjectionPoint(12);
const t11 = v17.constructor;
FuzzerInjectionPoint(13);
const v19 = new t11(Int16Array);
FuzzerInjectionPoint(14);
const t13 = v19.constructor;
FuzzerInjectionPoint(15);
new t13(256, Int16Array, F6, 256);
FuzzerInjectionPoint(16);