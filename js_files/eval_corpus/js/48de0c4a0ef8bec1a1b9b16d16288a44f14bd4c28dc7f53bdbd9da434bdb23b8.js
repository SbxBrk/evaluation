
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        return f4;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    f4.d = f4;
FuzzerInjectionPoint(6);
    async function f5(a6, a7, a8) {
FuzzerInjectionPoint(7);
        a7.length;
FuzzerInjectionPoint(8);
        a7.arguments = a7;
FuzzerInjectionPoint(9);
        try { a8(a7, a7, a7); } catch (e) {}
FuzzerInjectionPoint(10);
        const v11 = a8.constructor;
FuzzerInjectionPoint(11);
        v11();
FuzzerInjectionPoint(12);
        let v13;
FuzzerInjectionPoint(13);
        try { v13 = v11(); } catch (e) {}
FuzzerInjectionPoint(14);
        v13 ?? v13;
FuzzerInjectionPoint(15);
        const t13 = v11()?.constructor;
FuzzerInjectionPoint(16);
        t13();
FuzzerInjectionPoint(17);
        return a1;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    f5(f4, f4, f5).catch(a1);
FuzzerInjectionPoint(20);
    return f0;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const v20 = f0();
FuzzerInjectionPoint(23);
f0();
FuzzerInjectionPoint(24);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(25);
f0(v20, v20, f0);
FuzzerInjectionPoint(26);