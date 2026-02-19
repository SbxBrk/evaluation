
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i2 = -6, i3 = 10; i3; i3--) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f10() {
FuzzerInjectionPoint(4);
    const v31 = {

        p(a12, a13) {
FuzzerInjectionPoint(6);
            Array(122).fill(Array, a12, a12);
FuzzerInjectionPoint(7);
            const v20 = [-4,-9223372036854775807,65535,-46060,512];
FuzzerInjectionPoint(8);
            function f23(a24, a25, a26) {
FuzzerInjectionPoint(9);
                for (const v27 in a26) {
FuzzerInjectionPoint(10);
                    v20[a26];
FuzzerInjectionPoint(11);
                }
FuzzerInjectionPoint(12);
                return 122;
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            f23(-536870912, -26165n, -536870912);
FuzzerInjectionPoint(15);
            f23(BigUint64Array, Int32Array, "symbol");
FuzzerInjectionPoint(16);
            return BigUint64Array;
FuzzerInjectionPoint(17);
        },

    };
FuzzerInjectionPoint(19);
    v31.p("symbol", v31);
FuzzerInjectionPoint(20);
    return f10;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const v33 = f10();
FuzzerInjectionPoint(23);
f10();
FuzzerInjectionPoint(24);
%OptimizeFunctionOnNextCall(v33);
FuzzerInjectionPoint(25);
v33();