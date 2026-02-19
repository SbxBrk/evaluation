
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5, a6, a7) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    Object.defineProperty(this, "e", { configurable: true, value: Float64Array });
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v8 = new F2(F2, Float64Array, Uint32Array, Uint32Array);
FuzzerInjectionPoint(6);
Object.defineProperty(v8, "e", { writable: true, configurable: true, enumerable: true, value: Uint32Array });
FuzzerInjectionPoint(7);
function f9(a10) {
FuzzerInjectionPoint(8);
    class C11 {

        static n(a13, a14) {
FuzzerInjectionPoint(10);
            this.d = this;
FuzzerInjectionPoint(11);
        }

    }
FuzzerInjectionPoint(13);
    function f15(a16) {
FuzzerInjectionPoint(14);
        return a16;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    Object.defineProperty(C11, "d", { configurable: true, enumerable: true, set: f15 });
FuzzerInjectionPoint(17);
    let v17;
FuzzerInjectionPoint(18);
    try { v17 = C11.n(); } catch (e) {}
FuzzerInjectionPoint(19);
    return v17;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f9();
FuzzerInjectionPoint(22);
f9();
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(24);
f9();