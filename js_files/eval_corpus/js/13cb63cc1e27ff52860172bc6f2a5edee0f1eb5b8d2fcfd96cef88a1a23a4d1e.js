
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f5() {
FuzzerInjectionPoint(4);
    const v6 = [8,255,50530,34237,2147483649,-128,-63232];
FuzzerInjectionPoint(5);
    let v7 = f0 instanceof BigUint64Array;
FuzzerInjectionPoint(6);
    v7 **= v7;
FuzzerInjectionPoint(7);
    const t6 = {};
FuzzerInjectionPoint(8);
    t6.a = v6;
FuzzerInjectionPoint(9);
    const t8 = {};
FuzzerInjectionPoint(10);
    t8.b = v7;
FuzzerInjectionPoint(11);
    f0 === Uint16Array ? f0 : Uint16Array;
FuzzerInjectionPoint(12);
    return BigUint64Array;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f5();
FuzzerInjectionPoint(15);
f5();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(17);
f5();
FuzzerInjectionPoint(18);