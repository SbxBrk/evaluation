
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f4() {
FuzzerInjectionPoint(4);
        function f5() {
FuzzerInjectionPoint(5);
            return a3;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        const v8 = new SharedArrayBuffer(512);
FuzzerInjectionPoint(8);
        const v10 = new DataView(v8);
FuzzerInjectionPoint(9);
        v10.setInt16(DataView, f5, f5);
FuzzerInjectionPoint(10);
        return SharedArrayBuffer;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f4();
FuzzerInjectionPoint(13);
    f4();
FuzzerInjectionPoint(14);
    %OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(15);
    f4();
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
new F0(F0, F0);
FuzzerInjectionPoint(18);