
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
        v5.a;
FuzzerInjectionPoint(9);
        const v12 = new F2(6.730414432761006e+307);
FuzzerInjectionPoint(10);
        return v12;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    const v13 = f7(v0, v5, 51897);
FuzzerInjectionPoint(13);
    %OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(14);
    const v14 = f7(v5, 6.730414432761006e+307, 51897);
FuzzerInjectionPoint(15);
    v5[v5] = v5;
FuzzerInjectionPoint(16);
    f7(v5, v13, v14);
FuzzerInjectionPoint(17);
    v14.a = v14;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);