
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigUint64Array();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    v1.length;
FuzzerInjectionPoint(4);
    const v4 = {};
FuzzerInjectionPoint(5);
    try { v4(f2, BigUint64Array); } catch (e) {}
FuzzerInjectionPoint(6);
    const v6 = v1.length;
FuzzerInjectionPoint(7);
    let {...v7} = v1;
FuzzerInjectionPoint(8);
    Object.defineProperty(v7, 58, { value: v6 });
FuzzerInjectionPoint(9);
    return v6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);