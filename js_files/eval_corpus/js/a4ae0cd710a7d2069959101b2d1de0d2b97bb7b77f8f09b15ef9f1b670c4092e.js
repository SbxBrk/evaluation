
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v3 = new Uint8Array();
FuzzerInjectionPoint(3);
    const v5 = new BigInt64Array(Math, BigInt64Array);
FuzzerInjectionPoint(4);
    function f6(a7, a8) {
FuzzerInjectionPoint(5);
        a7.byteLength;
FuzzerInjectionPoint(6);
        return a7;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f6(v5);
FuzzerInjectionPoint(9);
    class C11 {

        constructor(a13, a14) {
FuzzerInjectionPoint(11);
            const t10 = this.e;
FuzzerInjectionPoint(12);
            const v16 = t10(v3);
FuzzerInjectionPoint(13);
            v16.d = v16;
FuzzerInjectionPoint(14);
            %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(15);
            f6(this);
FuzzerInjectionPoint(16);
        }

        e = f6;

    }
FuzzerInjectionPoint(19);
    new C11(BigInt64Array, f1);
FuzzerInjectionPoint(20);
    new C11(f1, Uint8Array);
FuzzerInjectionPoint(21);
    return Math;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
Math.valueOf = f1;
FuzzerInjectionPoint(24);
Math.log10(Math);