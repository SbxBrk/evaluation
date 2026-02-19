
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v9 = Math.sign(887817.6743419173 ^ Int32Array);
FuzzerInjectionPoint(3);
    const v10 = v9 - v9;
FuzzerInjectionPoint(4);
    function f11(a12) {
FuzzerInjectionPoint(5);
        class C13 {

            static n(a15, a16) {
FuzzerInjectionPoint(7);
                this.d = this;
FuzzerInjectionPoint(8);
            }

        }
FuzzerInjectionPoint(10);
        function f17(a18) {
FuzzerInjectionPoint(11);
            try { a18(BigUint64Array); } catch (e) {}
FuzzerInjectionPoint(12);
            return a18;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        Object.defineProperty(C13, "d", { configurable: true, enumerable: true, set: f17 });
FuzzerInjectionPoint(15);
        return C13.n();
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f11();
FuzzerInjectionPoint(18);
    f11(v10);
FuzzerInjectionPoint(19);
    const v23 = { e: v9 };
FuzzerInjectionPoint(20);
    return a3;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f2(BigUint64Array, BigUint64Array, Int32Array);
FuzzerInjectionPoint(23);
f2(Int32Array, Int32Array, f2);
FuzzerInjectionPoint(24);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(25);
f2();