
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [536870912,4];
FuzzerInjectionPoint(3);
    function f2(a3) {
FuzzerInjectionPoint(4);
        a3 ?? a3;
FuzzerInjectionPoint(5);
        const v5 = a3 >>> a3;
FuzzerInjectionPoint(6);
        const v8 = Array(122);
FuzzerInjectionPoint(7);
        v8.length;
FuzzerInjectionPoint(8);
        v8[73] = v8;
FuzzerInjectionPoint(9);
        const v10 = [1000000000.0,185453.66805808875,887.1083108101639,-Infinity,2.2250738585072014e-308,-9.96501636426367e+307];
FuzzerInjectionPoint(10);
        try { v10.indexOf(); } catch (e) {}
FuzzerInjectionPoint(11);
        const v12 = { __proto__: v8, ...v10 };
FuzzerInjectionPoint(12);
        const v13 = v12?.map;
FuzzerInjectionPoint(13);
        try { v13(); } catch (e) {}
FuzzerInjectionPoint(14);
        Object.defineProperty(v12, 65, { writable: true, enumerable: true, value: v1 });
FuzzerInjectionPoint(15);
        v12[64] = v5;
FuzzerInjectionPoint(16);
        const v15 = v12.toLocaleString();
FuzzerInjectionPoint(17);
        try { v15.trimEnd(); } catch (e) {}
FuzzerInjectionPoint(18);
        return f0;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    f2();
FuzzerInjectionPoint(21);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(22);
    return f0;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f0();
FuzzerInjectionPoint(25);
f0();
FuzzerInjectionPoint(26);
f0();
FuzzerInjectionPoint(27);