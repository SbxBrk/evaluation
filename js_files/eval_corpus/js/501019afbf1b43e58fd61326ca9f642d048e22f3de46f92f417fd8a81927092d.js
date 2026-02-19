
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v4 = new Float32Array();
FuzzerInjectionPoint(3);
    const v5 = v4.entries();
FuzzerInjectionPoint(4);
    v5.next(v5, Uint32Array, Uint32Array, v4, f1);
FuzzerInjectionPoint(5);
    const v7 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(6);
    v7.unshift.bind(Uint32Array);
FuzzerInjectionPoint(7);
    Object.defineProperty(v7, 82, { writable: true, enumerable: true, value: v7 });
FuzzerInjectionPoint(8);
    const v10 = v7[82];
FuzzerInjectionPoint(9);
    const v11 = v10.slice();
FuzzerInjectionPoint(10);
    try { v11.map(v11); } catch (e) {}
FuzzerInjectionPoint(11);
    const v13 = v10?.copyWithin;
FuzzerInjectionPoint(12);
    try { v13(); } catch (e) {}
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1(f1);
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);