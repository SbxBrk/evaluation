
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
        function F5(a7, a8) {
FuzzerInjectionPoint(4);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
            this.e = a3;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        const v9 = new F5();
FuzzerInjectionPoint(8);
        const v10 = v9.e;
FuzzerInjectionPoint(9);
        try { new v10(); } catch (e) {}
FuzzerInjectionPoint(10);
        function f12(a13, a14, a15) {
FuzzerInjectionPoint(11);
            const v17 = ("undefined").constructor;
FuzzerInjectionPoint(12);
            try { new v17(268435441); } catch (e) {}
FuzzerInjectionPoint(13);
            return v17;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        f12(a4, this, f12);
FuzzerInjectionPoint(16);
        f12(f12, a3, this);
FuzzerInjectionPoint(17);
        %OptimizeFunctionOnNextCall(f12);
FuzzerInjectionPoint(18);
    }

}
FuzzerInjectionPoint(20);
const v21 = new C1(C1);
FuzzerInjectionPoint(21);
function f22(a23) {
FuzzerInjectionPoint(22);
    function f24(a25) {
FuzzerInjectionPoint(23);
        return a25;
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    a = f24;
FuzzerInjectionPoint(26);
    return C1;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f22(v21);
FuzzerInjectionPoint(29);
f22();
FuzzerInjectionPoint(30);
%OptimizeFunctionOnNextCall(f22);
FuzzerInjectionPoint(31);
f22();