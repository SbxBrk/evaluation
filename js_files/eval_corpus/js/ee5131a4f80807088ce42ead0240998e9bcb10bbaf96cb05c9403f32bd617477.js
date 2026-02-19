
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = new Float32Array();
FuzzerInjectionPoint(3);
    const v9 = new Uint16Array(v6[58]);
FuzzerInjectionPoint(4);
    function F10(a12, a13) {
FuzzerInjectionPoint(5);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
        this.f = 665;
FuzzerInjectionPoint(7);
        for (let i15 = 0; i15 < 10; i15++) {
FuzzerInjectionPoint(8);
            const v21 = {};
FuzzerInjectionPoint(9);
            const v22 = {};
FuzzerInjectionPoint(10);
            const v23 = {};
FuzzerInjectionPoint(11);
            const v24 = {};
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    new F10();
FuzzerInjectionPoint(15);
    const v26 = new F10();
FuzzerInjectionPoint(16);
    new F10(v26, v9);
FuzzerInjectionPoint(17);
    return v9;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f1(f1, 665, f1());
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(21);
f1(f1, f1, 665);
FuzzerInjectionPoint(22);