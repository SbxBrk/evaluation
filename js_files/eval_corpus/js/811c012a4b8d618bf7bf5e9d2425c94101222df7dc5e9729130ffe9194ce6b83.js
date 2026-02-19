
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v7 = new Uint8ClampedArray();
FuzzerInjectionPoint(4);
    class C10 {

    }
FuzzerInjectionPoint(6);
    function f11(a12, a13) {
FuzzerInjectionPoint(7);
        a13.g = -999583.6677010162;
FuzzerInjectionPoint(8);
        a13.g = a13;
FuzzerInjectionPoint(9);
        const t8 = "string";
FuzzerInjectionPoint(10);
        t8[30] = C10;
FuzzerInjectionPoint(11);
        const v14 = v7.length;
FuzzerInjectionPoint(12);
        function F15(a17, a18, a19) {
FuzzerInjectionPoint(13);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(14);
            this.h = v14;
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        return Uint8ClampedArray;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    f11(C10, C10);
FuzzerInjectionPoint(19);
    %OptimizeFunctionOnNextCall(f11);
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
new F0();
FuzzerInjectionPoint(22);
new F0();
FuzzerInjectionPoint(23);
new F0();