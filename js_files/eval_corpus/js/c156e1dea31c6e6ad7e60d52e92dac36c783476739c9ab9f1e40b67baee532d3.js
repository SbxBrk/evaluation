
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
        v7 | v7;
FuzzerInjectionPoint(6);
        v4 >>> v7;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    let v10;
FuzzerInjectionPoint(9);
    try { v10 = new f5(a2); } catch (e) {}
FuzzerInjectionPoint(10);
    v10.constructor(v4);
FuzzerInjectionPoint(11);
    v10.constructor(a2);
FuzzerInjectionPoint(12);
    return f0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const t13 = f0();
FuzzerInjectionPoint(15);
t13().call();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);