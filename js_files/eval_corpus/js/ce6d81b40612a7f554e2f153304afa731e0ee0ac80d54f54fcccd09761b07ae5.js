
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { maxByteLength: 389533262 };
FuzzerInjectionPoint(2);
const v4 = new SharedArrayBuffer(1205, v2);
FuzzerInjectionPoint(3);
const v6 = new Int8Array(v4);
FuzzerInjectionPoint(4);
function f7(a8, a9) {
FuzzerInjectionPoint(5);
    v6["fill"]();
FuzzerInjectionPoint(6);
    return v4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
class C12 {

    static {
FuzzerInjectionPoint(10);
        function f14() {
FuzzerInjectionPoint(11);
            return f7;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        function f15(a16) {
FuzzerInjectionPoint(14);
            return C12;
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        Object.defineProperty(this, "constructor", { configurable: true, enumerable: true, get: f14, set: f15 });
FuzzerInjectionPoint(17);
        const t16 = this.constructor;
FuzzerInjectionPoint(18);
        t16(v2, f15, C12, f15);
FuzzerInjectionPoint(19);
    }

}