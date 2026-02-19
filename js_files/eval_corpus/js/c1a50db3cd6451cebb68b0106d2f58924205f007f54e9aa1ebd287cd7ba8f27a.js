
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = a1 ^ a1;
FuzzerInjectionPoint(3);
    const v5 = a2 - a2;
FuzzerInjectionPoint(4);
    v5 != v5;
FuzzerInjectionPoint(5);
    class C7 {

    }
FuzzerInjectionPoint(7);
    const v8 = C7.constructor;
FuzzerInjectionPoint(8);
    v8(v4);
FuzzerInjectionPoint(9);
    const v10 = v8();
FuzzerInjectionPoint(10);
    v10 ?? v10;
FuzzerInjectionPoint(11);
    eval(a2);
FuzzerInjectionPoint(12);
    const v15 = Math.imul();
FuzzerInjectionPoint(13);
    v15 >> v15;
FuzzerInjectionPoint(14);
    const v17 = Math.log10(eval);
FuzzerInjectionPoint(15);
    v17 >> v17;
FuzzerInjectionPoint(16);
    function f19(a20, a21, a22) {
FuzzerInjectionPoint(17);
        return a22;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    const v23 = f19();
FuzzerInjectionPoint(20);
    v23 / v23;
FuzzerInjectionPoint(21);
    return v23;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f0(f0, f0, f0);
FuzzerInjectionPoint(24);
f0();
FuzzerInjectionPoint(25);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(26);
f0();