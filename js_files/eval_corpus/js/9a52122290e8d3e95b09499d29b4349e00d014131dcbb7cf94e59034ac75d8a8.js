
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8Array(Uint8Array, Uint8Array);
FuzzerInjectionPoint(2);
const v10 = {

    toString(a3, a4) {
FuzzerInjectionPoint(4);
        a3.buffer.transfer();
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
        Object.defineProperty(a3, 1242, { get: f7, set: f8 });
FuzzerInjectionPoint(12);
        return a3;
FuzzerInjectionPoint(13);
    },

};
FuzzerInjectionPoint(15);
try { v10.toString(v1); } catch (e) {}