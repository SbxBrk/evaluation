
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    let v3 = f0 instanceof BigUint64Array;
FuzzerInjectionPoint(6);
    v3 **= v3;
FuzzerInjectionPoint(7);
    const v4 = /W/dsgi;
FuzzerInjectionPoint(8);
    const v5 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(9);
    function f6(a7, a8) {
FuzzerInjectionPoint(10);
        const v9 = { ...v4 };
FuzzerInjectionPoint(11);
        return v5;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    const t12 = {};
FuzzerInjectionPoint(14);
    t12.b = v3;
FuzzerInjectionPoint(15);
    return f2;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);
f2();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(20);
f2();
FuzzerInjectionPoint(21);