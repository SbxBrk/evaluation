
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static #o(a5, a6) {
FuzzerInjectionPoint(3);
        let v7;
FuzzerInjectionPoint(4);
        try { v7 = a6.isSealed(this, a6, a6); } catch (e) {}
FuzzerInjectionPoint(5);
        super.b |= v7;
FuzzerInjectionPoint(6);
        return a5[Symbol.matchAll];
FuzzerInjectionPoint(7);
    }

    b = -1.743294048835569e+308;

    5;

}
FuzzerInjectionPoint(11);
try { C3.toString(); } catch (e) {}
FuzzerInjectionPoint(12);
new C3();
FuzzerInjectionPoint(13);
new C3();
FuzzerInjectionPoint(14);
new C3();
FuzzerInjectionPoint(15);
function f20(a21, a22, a23) {
FuzzerInjectionPoint(16);
    let v24 = 1.6578715302945435e+308 << a21;
FuzzerInjectionPoint(17);
    v24--;
FuzzerInjectionPoint(18);
    const v26 = v24 >>> 2147483649;
FuzzerInjectionPoint(19);
    const v27 = { [-65537]: v26 };
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
try { f20(2147483649, 1.6578715302945435e+308, "9007199254740990"); } catch (e) {}
FuzzerInjectionPoint(22);
f20();
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f20);
FuzzerInjectionPoint(24);
f20();