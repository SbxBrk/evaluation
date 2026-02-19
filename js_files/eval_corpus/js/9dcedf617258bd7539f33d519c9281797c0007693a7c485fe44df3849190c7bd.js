
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F3(C1, -536870912, C1, C1);
FuzzerInjectionPoint(8);
function f10() {
FuzzerInjectionPoint(9);
    const v11 = [536870912,4];
FuzzerInjectionPoint(10);
    Object.defineProperty(v11, 7, { configurable: true, enumerable: true, value: v11 });
FuzzerInjectionPoint(11);
    class C13 {

    }
FuzzerInjectionPoint(13);
    function f14(a15) {
FuzzerInjectionPoint(14);
        a15 ?? a15;
FuzzerInjectionPoint(15);
        a15 >>> a15;
FuzzerInjectionPoint(16);
        const v18 = { f: a15 };
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    try { f14(v11); } catch (e) {}
FuzzerInjectionPoint(19);
    f14();
FuzzerInjectionPoint(20);
    %OptimizeFunctionOnNextCall(f14);
FuzzerInjectionPoint(21);
    for (let v22 = 0; v22 < 5; v22++) {
FuzzerInjectionPoint(22);
        v22 !== v22;
FuzzerInjectionPoint(23);
        function f24() {
FuzzerInjectionPoint(24);
        }
FuzzerInjectionPoint(25);
        function f25(a26, a27) {
FuzzerInjectionPoint(26);
        }
FuzzerInjectionPoint(27);
        f24.constructor = f25;
FuzzerInjectionPoint(28);
        const v28 = f24?.constructor;
FuzzerInjectionPoint(29);
        try { new v28(C1); } catch (e) {}
FuzzerInjectionPoint(30);
        v22 && v22;
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    v11[7];
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
f10.apply(v2, C1);
FuzzerInjectionPoint(35);
f10();
FuzzerInjectionPoint(36);
%OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(37);
try { f10(); } catch (e) {}