
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
BigUint64Array.__proto__ = this;
FuzzerInjectionPoint(2);
const v3 = { __proto__: Uint32Array };
FuzzerInjectionPoint(3);
const v10 = {

    p(a5, a6) {
FuzzerInjectionPoint(5);
        function f7() {
FuzzerInjectionPoint(6);
            return this;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        function f8(a9) {
FuzzerInjectionPoint(9);
            return a9;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        Object.defineProperty(Uint32Array, "valueOf", { configurable: true, get: f7, set: f8 });
FuzzerInjectionPoint(12);
        return Uint32Array;
FuzzerInjectionPoint(13);
    },

};
FuzzerInjectionPoint(15);
v10.p();