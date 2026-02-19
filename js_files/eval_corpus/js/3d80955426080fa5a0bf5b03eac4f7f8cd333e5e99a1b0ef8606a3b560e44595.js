
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Promise.prototype;
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    const v6 = {};
FuzzerInjectionPoint(4);
    v6.constructor = f2;
FuzzerInjectionPoint(5);
    const v7 = v6.constructor;
FuzzerInjectionPoint(6);
    let v8;
FuzzerInjectionPoint(7);
    try { v8 = v7.create(a3, v6); } catch (e) {}
FuzzerInjectionPoint(8);
    return v8;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f2.create = v1;
FuzzerInjectionPoint(11);
const v9 = f2();
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
f2(f2, v9, v9);
FuzzerInjectionPoint(15);