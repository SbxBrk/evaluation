
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1000000000.0,0.1305237844527808,-1.1807747599963314e+308,NaN,706.5218533681252,-1000000.0];
FuzzerInjectionPoint(2);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v6 = new F1(F1, v0, v0);
FuzzerInjectionPoint(6);
function f7(a8) {
FuzzerInjectionPoint(7);
    return v0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
v6.toString = f7;
FuzzerInjectionPoint(10);
class C10 {

}
FuzzerInjectionPoint(12);
function f11() {
FuzzerInjectionPoint(13);
    try { ("undefined").replace(BigInt64Array, v6); } catch (e) {}
FuzzerInjectionPoint(14);
    return typeof C10;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f11();
FuzzerInjectionPoint(17);
f11();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(19);
f11();