
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 5; v0++) {
FuzzerInjectionPoint(2);
    function F2(a4) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
        this.a = a4;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v5 = new F2(51897);
FuzzerInjectionPoint(7);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(8);
        const t7 = a9.constructor;
FuzzerInjectionPoint(9);
        new t7(a8);
FuzzerInjectionPoint(10);
        v5.a;
FuzzerInjectionPoint(11);
        const v14 = new F2(6.730414432761006e+307);
FuzzerInjectionPoint(12);
        return v14;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const v15 = f7(v0, v5);
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(16);
    f7(v5, 6.730414432761006e+307);
FuzzerInjectionPoint(17);
    v5[v5] = v5;
FuzzerInjectionPoint(18);
    f7(v5, v15);
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);