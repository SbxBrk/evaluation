
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = new F0(F0);
FuzzerInjectionPoint(5);
function f4(a5) {
FuzzerInjectionPoint(6);
    return f4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v3[Symbol.hasInstance] = f4;
FuzzerInjectionPoint(9);
function f8(a9, a10) {
FuzzerInjectionPoint(10);
    return a10;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
v3[Symbol.hasInstance] = f8;
FuzzerInjectionPoint(13);
function f12() {
FuzzerInjectionPoint(14);
    try {
FuzzerInjectionPoint(15);
        v3 instanceof v3;
FuzzerInjectionPoint(16);
    } catch(e14) {
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return Symbol;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f12();
FuzzerInjectionPoint(21);
f12();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f12);
FuzzerInjectionPoint(23);
f12();
FuzzerInjectionPoint(24);