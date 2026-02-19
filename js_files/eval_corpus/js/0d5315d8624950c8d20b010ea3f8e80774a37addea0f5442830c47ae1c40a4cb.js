
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    let v5 = 1e-15;
FuzzerInjectionPoint(4);
    function f7(a8, a9, a10, a11) {
FuzzerInjectionPoint(5);
        v5 = 0.1448691127490499;
FuzzerInjectionPoint(6);
        function f12() {
FuzzerInjectionPoint(7);
            return f12;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        return a8;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f7(F0, this, F0, a3);
FuzzerInjectionPoint(12);
    %OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
new F0(F0, F0, F0);
FuzzerInjectionPoint(15);
new F0();
FuzzerInjectionPoint(16);
new F0();
FuzzerInjectionPoint(17);
function f17(a18, a19) {
FuzzerInjectionPoint(18);
    a19.b = a19;
FuzzerInjectionPoint(19);
    try {
FuzzerInjectionPoint(20);
        WeakSet.add();
FuzzerInjectionPoint(21);
    } catch(e22) {
FuzzerInjectionPoint(22);
        e22.stack;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    return WeakSet;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
class C24 {

    constructor(a26, a27) {
FuzzerInjectionPoint(28);
        this.e(a26, this);
FuzzerInjectionPoint(29);
    }

    e = f17;

}
FuzzerInjectionPoint(32);
new C24();