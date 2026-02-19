
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static #b;

}
FuzzerInjectionPoint(4);
new C0();
FuzzerInjectionPoint(5);
function f3() {
FuzzerInjectionPoint(6);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v7 = new Uint32Array(3127);
FuzzerInjectionPoint(9);
    v7[121] = v7;
FuzzerInjectionPoint(10);
    function f10(a11, a12, a13, a14) {
FuzzerInjectionPoint(11);
        a14[520];
FuzzerInjectionPoint(12);
        return a14;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const v16 = f10(9, 9, BigInt64Array, v7);
FuzzerInjectionPoint(15);
    v16[1434] = v16;
FuzzerInjectionPoint(16);
    f10(2455, 3127, BigInt64Array, v16);
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f3();
FuzzerInjectionPoint(19);
f3();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(21);
f3();