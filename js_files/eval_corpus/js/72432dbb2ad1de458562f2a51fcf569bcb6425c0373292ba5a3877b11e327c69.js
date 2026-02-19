
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    valueOf(a3, a4) {
FuzzerInjectionPoint(3);
        Object.defineProperty(WeakSet, "e", { value: a4 });
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
const v5 = new C1();
FuzzerInjectionPoint(7);
const v11 = new Uint16Array(140);
FuzzerInjectionPoint(8);
function f12(a13, a14, a15) {
FuzzerInjectionPoint(9);
    const v16 = a13 ?? a13;
FuzzerInjectionPoint(10);
    const v17 = -1801n ?? a13;
FuzzerInjectionPoint(11);
    const v18 = v17 ?? v17;
FuzzerInjectionPoint(12);
    for (const v19 in a14) {
FuzzerInjectionPoint(13);
        C1[-2147483649];
FuzzerInjectionPoint(14);
        v5.valueOf(8n, v16, a15, v18);
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    return a14;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f12(v11, v11);
FuzzerInjectionPoint(19);
f12(v5, 8n, C1);
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f12);
FuzzerInjectionPoint(21);
f12(WeakSet, -2147483649, 8n);