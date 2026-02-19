
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /[^GIFA]/mdvg;
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    return f1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f3() {
FuzzerInjectionPoint(6);
    return v0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1[Symbol.species] = f3;
FuzzerInjectionPoint(9);
v0.constructor = f1;
FuzzerInjectionPoint(10);
("1").split(v0);
FuzzerInjectionPoint(11);