
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v3 = new Float64Array(1571);
FuzzerInjectionPoint(4);
function F4(a6, a7) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    function f8(a9) {
FuzzerInjectionPoint(7);
        const v10 = { getOwnPropertyDescriptor: f0 };
FuzzerInjectionPoint(8);
        const v12 = new Proxy(this, v10);
FuzzerInjectionPoint(9);
        v12[28] = v12;
FuzzerInjectionPoint(10);
        return v10;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    a7.toString = f8;
FuzzerInjectionPoint(13);
    a7[117] = a7;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
try { new F4(v3, v3); } catch (e) {}
FuzzerInjectionPoint(16);