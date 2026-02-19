
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    function f3(a4, a5) {
FuzzerInjectionPoint(3);
        const v6 = {};
FuzzerInjectionPoint(4);
        new BigInt64Array(__proto__, a4, a4);
FuzzerInjectionPoint(5);
        let v10;
FuzzerInjectionPoint(6);
        try { v10 = Symbol.keyFor(__proto__); } catch (e) {}
FuzzerInjectionPoint(7);
        v10 ?? v10;
FuzzerInjectionPoint(8);
        const v12 = Symbol.isConcatSpreadable;
FuzzerInjectionPoint(9);
        v12.description;
FuzzerInjectionPoint(10);
        Symbol.for();
FuzzerInjectionPoint(11);
        v12.description;
FuzzerInjectionPoint(12);
        class C16 {

        }
FuzzerInjectionPoint(14);
        v6[v12] = v6;
FuzzerInjectionPoint(15);
        return f1;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    const v17 = f3();
FuzzerInjectionPoint(18);
    f3();
FuzzerInjectionPoint(19);
    f3(f1, a2);
FuzzerInjectionPoint(20);
    return v17;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const v20 = f1();
FuzzerInjectionPoint(23);
f1(v20);
FuzzerInjectionPoint(24);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(25);
f1(v20);