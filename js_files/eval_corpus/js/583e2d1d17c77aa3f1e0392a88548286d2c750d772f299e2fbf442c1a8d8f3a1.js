
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [536870912,4];
FuzzerInjectionPoint(3);
    function f2(a3) {
FuzzerInjectionPoint(4);
        const v4 = a3 >>> a3;
FuzzerInjectionPoint(5);
        const v7 = Array(122);
FuzzerInjectionPoint(6);
        v7[73] = v7;
FuzzerInjectionPoint(7);
        const v8 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(8);
        const v9 = { __proto__: v7, ...v8 };
FuzzerInjectionPoint(9);
        Object.defineProperty(v9, 65, { writable: true, enumerable: true, value: v1 });
FuzzerInjectionPoint(10);
        v9[64] = v4;
FuzzerInjectionPoint(11);
        v9.toLocaleString();
FuzzerInjectionPoint(12);
        return f0;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const v11 = f2();
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(16);
    return v11;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);