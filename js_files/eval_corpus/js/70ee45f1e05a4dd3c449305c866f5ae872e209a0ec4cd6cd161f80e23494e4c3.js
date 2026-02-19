
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = ~BigUint64Array;
FuzzerInjectionPoint(3);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(4);
        const v10 = { ...f6 };
FuzzerInjectionPoint(5);
        return a2;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f6(v5);
FuzzerInjectionPoint(8);
    const v12 = f6.constructor;
FuzzerInjectionPoint(9);
    const v13 = new v12();
FuzzerInjectionPoint(10);
    v13.prototype;
FuzzerInjectionPoint(11);
    arguments.e = arguments;
FuzzerInjectionPoint(12);
    let v16 = -8.667501055480269;
FuzzerInjectionPoint(13);
    v16--;
FuzzerInjectionPoint(14);
    function f18(a19) {
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    const v20 = f18();
FuzzerInjectionPoint(17);
    v20 | v20;
FuzzerInjectionPoint(18);
    const v22 = {};
FuzzerInjectionPoint(19);
    return v12;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f1(f1, BigUint64Array, f1);
FuzzerInjectionPoint(22);
f1(BigUint64Array, BigUint64Array, BigUint64Array);
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(24);
f1();
FuzzerInjectionPoint(25);