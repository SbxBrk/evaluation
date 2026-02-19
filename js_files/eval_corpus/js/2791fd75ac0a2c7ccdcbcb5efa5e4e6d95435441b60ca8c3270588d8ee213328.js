
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function F1() {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F1();
FuzzerInjectionPoint(7);
new F1();
FuzzerInjectionPoint(8);
new Date();
FuzzerInjectionPoint(9);
class C7 {

    #e;

}
FuzzerInjectionPoint(12);
function f8() {
FuzzerInjectionPoint(13);
    const v9 = [-4262,-6,4,6,-3596,-65536,-128,575272816,-4096];
FuzzerInjectionPoint(14);
    v9[1] = v9;
FuzzerInjectionPoint(15);
    const v11 = Math.round(v9);
FuzzerInjectionPoint(16);
    v11 ** v11;
FuzzerInjectionPoint(17);
    return f8;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f8();
FuzzerInjectionPoint(20);
f8();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(22);
f8();