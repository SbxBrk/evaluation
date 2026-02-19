
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function F6(a8, a9) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
        this.b = a9;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v10 = new F6(4.0, 2.0);
FuzzerInjectionPoint(7);
    new F6(4.0, -447.26600510221795);
FuzzerInjectionPoint(8);
    function f12() {
FuzzerInjectionPoint(9);
        const v14 = new F6();
FuzzerInjectionPoint(10);
        v10[2147483647] = f12;
FuzzerInjectionPoint(11);
        v14.g += 3975;
FuzzerInjectionPoint(12);
        return 3975;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f12();
FuzzerInjectionPoint(15);
    %OptimizeMaglevOnNextCall(f12);
FuzzerInjectionPoint(16);
    f12();
FuzzerInjectionPoint(17);
    return 2.0;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v17 = f0();
FuzzerInjectionPoint(20);
f0(v17, v17);
FuzzerInjectionPoint(21);