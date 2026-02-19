
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    a2 ?? a2;
FuzzerInjectionPoint(3);
    const v6 = [0.2577902317551829,1000000000000.0,-0.0];
FuzzerInjectionPoint(4);
    function F7(a9, a10, a11) {
FuzzerInjectionPoint(5);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
        const v12 = a9.toString();
FuzzerInjectionPoint(7);
        v12.startsWith(v12);
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v14 = new F7(v6);
FuzzerInjectionPoint(10);
    const v15 = v14?.constructor;
FuzzerInjectionPoint(11);
    try { new v15(); } catch (e) {}
FuzzerInjectionPoint(12);
    const v17 = v14.constructor;
FuzzerInjectionPoint(13);
    try { new v17(Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(14);
    const v19 = new v17(F7);
FuzzerInjectionPoint(15);
    v19.constructor;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(21);
f1();
FuzzerInjectionPoint(22);