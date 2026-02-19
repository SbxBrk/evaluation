
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Set {

}
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    const v20 = {

        p(a5, a6) {
FuzzerInjectionPoint(6);
            const v9 = [-4,-9223372036854775807,65535,-46060,512];
FuzzerInjectionPoint(7);
            function f12(a13, a14, a15) {
FuzzerInjectionPoint(8);
                for (const v16 in a15) {
FuzzerInjectionPoint(9);
                    v9[a15];
FuzzerInjectionPoint(10);
                }
FuzzerInjectionPoint(11);
                return Set;
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            f12(-536870912, -26165n, -536870912);
FuzzerInjectionPoint(14);
            f12(BigUint64Array, Int32Array, "symbol");
FuzzerInjectionPoint(15);
            return f12;
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    v20["p"]();
FuzzerInjectionPoint(19);
    return f3;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v23 = f3();
FuzzerInjectionPoint(22);
f3();
FuzzerInjectionPoint(23);
const v25 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(24);
function f26(a27, a28) {
FuzzerInjectionPoint(25);
    %OptimizeFunctionOnNextCall(v23);
FuzzerInjectionPoint(26);
    v23();
FuzzerInjectionPoint(27);
    return a28;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
v25.toString = f26;
FuzzerInjectionPoint(30);
class C30 extends C2 {

    [v25] = v25;

}