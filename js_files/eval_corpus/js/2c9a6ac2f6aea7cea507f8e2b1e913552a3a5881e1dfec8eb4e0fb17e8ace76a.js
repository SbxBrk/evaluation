
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F2(a4) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    function f5(a6) {
FuzzerInjectionPoint(7);
        return Array;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    Object.defineProperty(a4, Symbol.toPrimitive, { configurable: true, enumerable: true, value: f5 });
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
new F2(F0);
FuzzerInjectionPoint(12);
class C12 extends Date {

}
FuzzerInjectionPoint(14);
const v13 = [-3.0,0.592249781775989,-1e-15,2.220446049250313e-16,-1000000000000.0,-Infinity,9.754403276919557];
FuzzerInjectionPoint(15);
class C14 {

    constructor(a16, a17, a18, a19) {
FuzzerInjectionPoint(17);
        try { a18.UTC(this, a19, F0); } catch (e) {}
FuzzerInjectionPoint(18);
    }

}
FuzzerInjectionPoint(20);
new C14(Date, v13, C12);