
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v4 = new Int32Array(3069);
FuzzerInjectionPoint(3);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(4);
        v4[v5];
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v9 = new Uint32Array(3127);
FuzzerInjectionPoint(7);
    v9[121] = v9;
FuzzerInjectionPoint(8);
    function f12(a13, a14, a15, a16) {
FuzzerInjectionPoint(9);
        a16[520];
FuzzerInjectionPoint(10);
        return a16;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    const v18 = f12(9, 9, BigInt64Array, v9);
FuzzerInjectionPoint(13);
    v18[1434] = v18;
FuzzerInjectionPoint(14);
    f12(2455, 3127, BigInt64Array, v18)[2544];
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);