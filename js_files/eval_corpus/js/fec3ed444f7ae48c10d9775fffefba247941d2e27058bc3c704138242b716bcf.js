
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
-Infinity;
FuzzerInjectionPoint(2);
class C3 {

    n(a5) {
FuzzerInjectionPoint(4);
    }

    static m(a7, a8) {
FuzzerInjectionPoint(6);
        const v9 = {};
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
function F11(a13) {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v14 = %WasmArray();
FuzzerInjectionPoint(13);
const t12 = "global";
FuzzerInjectionPoint(14);
t12[2147483649] = v14.__proto__;