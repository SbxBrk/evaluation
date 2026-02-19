
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(4);
    function F3(a5) {
FuzzerInjectionPoint(5);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
        this.a = a5;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v6 = new F3(51897);
FuzzerInjectionPoint(9);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(10);
        a10[Symbol.toPrimitive] = f0;
FuzzerInjectionPoint(11);
        v6.a;
FuzzerInjectionPoint(12);
        const v15 = new F3(6.730414432761006e+307);
FuzzerInjectionPoint(13);
        v15.h = v15;
FuzzerInjectionPoint(14);
        v6.__proto__;
FuzzerInjectionPoint(15);
        return v15;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    const v17 = f8(v1, v6);
FuzzerInjectionPoint(18);
    %OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(19);
    const v18 = f8(v6, 6.730414432761006e+307);
FuzzerInjectionPoint(20);
    v6[v6] = v6;
FuzzerInjectionPoint(21);
    f8(v6, v17);
FuzzerInjectionPoint(22);
    v18.a = v18;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);