
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = a1 ?? a1;
FuzzerInjectionPoint(3);
    const v3 = v2 ?? v2;
FuzzerInjectionPoint(4);
    v3 ?? v3;
FuzzerInjectionPoint(5);
    class C5 {

    }
FuzzerInjectionPoint(7);
    const t6 = C5.bind();
FuzzerInjectionPoint(8);
    new t6();
FuzzerInjectionPoint(9);
    const v8 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(10);
    Object.defineProperty(v8, 82, { writable: true, enumerable: true, value: v8 });
FuzzerInjectionPoint(11);
    try { v8.every(); } catch (e) {}
FuzzerInjectionPoint(12);
    const v10 = C5.constructor();
FuzzerInjectionPoint(13);
    v10.prototype = v10;
FuzzerInjectionPoint(14);
    return v3;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();