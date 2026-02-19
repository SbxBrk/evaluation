
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Map();
FuzzerInjectionPoint(2);
class C4 {

}
FuzzerInjectionPoint(4);
function f5(a6, a7) {
FuzzerInjectionPoint(5);
    a7[16];
FuzzerInjectionPoint(6);
    const v9 = {};
FuzzerInjectionPoint(7);
    function f10(a11, a12) {
FuzzerInjectionPoint(8);
        new Uint8Array();
FuzzerInjectionPoint(9);
        const t8 = -7631;
FuzzerInjectionPoint(10);
        t8[5] <<= -46553;
FuzzerInjectionPoint(11);
        function f19(a20, a21, a22) {
FuzzerInjectionPoint(12);
            const v23 = {};
FuzzerInjectionPoint(13);
            return `bigint${v23}-2${v23}x4Mx${4294967296}Osvx${f10}join`;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        f19(f10, f19(), f10);
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f10(f10, f10);
FuzzerInjectionPoint(18);
    f10();
FuzzerInjectionPoint(19);
    return v9;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v29 = f5(C4, C4);
FuzzerInjectionPoint(22);
class C31 {

    constructor(a33, a34) {
FuzzerInjectionPoint(24);
        f5(this, v29);
FuzzerInjectionPoint(25);
        %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(26);
        f5(this, v29);
FuzzerInjectionPoint(27);
    }

}
FuzzerInjectionPoint(29);
new C31(C4, f5, v1);