
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Uint16Array.of();
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    const v8 = this.Intl.NumberFormat;
FuzzerInjectionPoint(4);
    v8(v8, v8, v8);
FuzzerInjectionPoint(5);
    function f10(a11, a12, a13) {
FuzzerInjectionPoint(6);
        const v14 = a11 ?? a11;
FuzzerInjectionPoint(7);
        new Uint32Array();
FuzzerInjectionPoint(8);
        new Int16Array();
FuzzerInjectionPoint(9);
        new Int8Array();
FuzzerInjectionPoint(10);
        function f21(a22) {
FuzzerInjectionPoint(11);
            const v23 = a22 % a22;
FuzzerInjectionPoint(12);
            v14 >>> v23;
FuzzerInjectionPoint(13);
            return a13 * v23;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        let v26;
FuzzerInjectionPoint(16);
        try { v26 = new f21(a12); } catch (e) {}
FuzzerInjectionPoint(17);
        v26.constructor(a12);
FuzzerInjectionPoint(18);
        return f10;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    const v28 = f10();
FuzzerInjectionPoint(21);
    const v29 = v28();
FuzzerInjectionPoint(22);
    f10(v28, v29, v29);
FuzzerInjectionPoint(23);
    v1[Symbol.toStringTag];
FuzzerInjectionPoint(24);
    return Uint16Array;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
const v34 = f2(Uint16Array, v1, v1);
FuzzerInjectionPoint(27);
const v35 = f2(v34, v34, Uint16Array);
FuzzerInjectionPoint(28);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(29);
f2(v35, v35, Uint16Array);
FuzzerInjectionPoint(30);