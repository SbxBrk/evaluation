
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    let v4;
FuzzerInjectionPoint(5);
    try { v4 = Math.round(Math); } catch (e) {}
FuzzerInjectionPoint(6);
    function F5(a7, a8) {
FuzzerInjectionPoint(7);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
        this.f = f1;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v9 = new F5();
FuzzerInjectionPoint(11);
    const v10 = v9.constructor;
FuzzerInjectionPoint(12);
    try { new v10(v4, f1); } catch (e) {}
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(17);
const v14 = f0();
FuzzerInjectionPoint(18);
try { v14.entries(); } catch (e) {}
FuzzerInjectionPoint(19);