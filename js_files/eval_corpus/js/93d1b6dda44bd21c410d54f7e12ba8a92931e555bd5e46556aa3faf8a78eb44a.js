
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6) {
FuzzerInjectionPoint(3);
        const v7 = {};
FuzzerInjectionPoint(4);
        BigInt64Array.prototype = BigInt64Array;
FuzzerInjectionPoint(5);
        new BigInt64Array(a3, __proto__, a6);
FuzzerInjectionPoint(6);
        try { Symbol.keyFor(__proto__); } catch (e) {}
FuzzerInjectionPoint(7);
        const v11 = Symbol.isConcatSpreadable;
FuzzerInjectionPoint(8);
        try {
FuzzerInjectionPoint(9);
            Reflect.apply(Math.max);
FuzzerInjectionPoint(10);
        } catch(e16) {
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        v11.description;
FuzzerInjectionPoint(13);
        class C18 {

        }
FuzzerInjectionPoint(15);
        v7[v11] = v7;
FuzzerInjectionPoint(16);
        return Symbol;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    f4();
FuzzerInjectionPoint(19);
    f4();
FuzzerInjectionPoint(20);
    f4();
FuzzerInjectionPoint(21);
    return BigInt64Array;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f2();
FuzzerInjectionPoint(24);
f2();
FuzzerInjectionPoint(25);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(26);
f2();