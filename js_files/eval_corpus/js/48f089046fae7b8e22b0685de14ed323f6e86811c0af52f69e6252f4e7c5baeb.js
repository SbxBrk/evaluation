
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        const v6 = new ArrayBuffer(257, { maxByteLength: 257 });
FuzzerInjectionPoint(4);
        const v8 = new Int32Array(v6);
FuzzerInjectionPoint(5);
        function f9() {
FuzzerInjectionPoint(6);
            function f10(a11, a12) {
FuzzerInjectionPoint(7);
                return a12;
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            return f10;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        Object.defineProperty(v8, "toString", { enumerable: true, get: f9 });
FuzzerInjectionPoint(12);
        v8[56] = v8;
FuzzerInjectionPoint(13);
        return f1;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f1();
FuzzerInjectionPoint(16);
    %OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(17);
    return f0;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
const t18 = f0();
FuzzerInjectionPoint(21);
t18();
FuzzerInjectionPoint(22);