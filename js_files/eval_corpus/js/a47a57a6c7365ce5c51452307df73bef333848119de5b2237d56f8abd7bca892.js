
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = Array(65535);
FuzzerInjectionPoint(5);
function F5(a7, a8) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F5(F0, F0, v4);
FuzzerInjectionPoint(9);
function f10() {
FuzzerInjectionPoint(10);
    gc();
FuzzerInjectionPoint(11);
    return F0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f10();
FuzzerInjectionPoint(14);
f10();
FuzzerInjectionPoint(15);
const v15 = /(g(?:a*)+(\p{gc=Nd}))/vgy;
FuzzerInjectionPoint(16);
v15.cause = F0;
FuzzerInjectionPoint(17);
("E").replace(v15);
FuzzerInjectionPoint(18);