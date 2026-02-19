
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function F4(a6, a7) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
        this.b = a7;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v8 = new F4(4.0, 2.0);
FuzzerInjectionPoint(7);
    new F4(4.0, -447.26600510221795);
FuzzerInjectionPoint(8);
    function f10() {
FuzzerInjectionPoint(9);
        const v12 = new F4();
FuzzerInjectionPoint(10);
        v8[2147483647] = f10;
FuzzerInjectionPoint(11);
        v12.g += 3975;
FuzzerInjectionPoint(12);
        return 4.0;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f10();
FuzzerInjectionPoint(15);
    %OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(16);
    f10();
FuzzerInjectionPoint(17);
    return 2.0;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);