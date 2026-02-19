
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [536870912,268435441,4294967295,-65535,268435441,-65535,10];
FuzzerInjectionPoint(2);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    this.h = v0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v6 = new F1();
FuzzerInjectionPoint(7);
for (const v7 in v6) {
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f8() {
FuzzerInjectionPoint(10);
    undefined ** undefined;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f8();
FuzzerInjectionPoint(13);
f8();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(15);
f8();
FuzzerInjectionPoint(16);