
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C5 extends Uint8ClampedArray {

    }
FuzzerInjectionPoint(4);
    const v6 = new C5();
FuzzerInjectionPoint(5);
    const v8 = Math.acosh();
FuzzerInjectionPoint(6);
    function f10(a11, a12, a13) {
FuzzerInjectionPoint(7);
        for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(8);
            v6[11] = v14 * v14;
FuzzerInjectionPoint(9);
            try { ("55855").repeat(v8); } catch (e) {}
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        return a11;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f10(v8, v6, v6);
FuzzerInjectionPoint(14);
    return v6;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v18 = f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
f0(v18, v18, f0);