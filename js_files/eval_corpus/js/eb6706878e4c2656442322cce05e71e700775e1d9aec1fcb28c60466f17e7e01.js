
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = a1 ?? a1;
FuzzerInjectionPoint(3);
    function f5(a6) {
FuzzerInjectionPoint(4);
        const v7 = a6 % a6;
FuzzerInjectionPoint(5);
        const v8 = v4 >>> v7;
FuzzerInjectionPoint(6);
        a3 * v7;
FuzzerInjectionPoint(7);
        return v8;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    let v10;
FuzzerInjectionPoint(10);
    try { v10 = new f5(a2); } catch (e) {}
FuzzerInjectionPoint(11);
    v10.constructor(v4);
FuzzerInjectionPoint(12);
    v10.constructor(a2);
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v13 = f0();
FuzzerInjectionPoint(16);
const v14 = v13();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
f0(f0, v13, v14);
FuzzerInjectionPoint(19);