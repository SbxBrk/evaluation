
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(4);
    const v16 = {

        valueOf(a6, a7) {
FuzzerInjectionPoint(6);
            function f8() {
FuzzerInjectionPoint(7);
                const v10 = new ArrayBuffer(a7, ArrayBuffer);
FuzzerInjectionPoint(8);
                const v12 = new DataView(v10);
FuzzerInjectionPoint(9);
                let v13;
FuzzerInjectionPoint(10);
                try { v13 = v12.getFloat64(a6, C0); } catch (e) {}
FuzzerInjectionPoint(11);
                v13 ?? v13;
FuzzerInjectionPoint(12);
                return v13;
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            %OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(15);
            f8();
FuzzerInjectionPoint(16);
            return this;
FuzzerInjectionPoint(17);
        },

    };
FuzzerInjectionPoint(19);
    v16.valueOf(f1, a2, a3, v16);
FuzzerInjectionPoint(20);
    return a3;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f1(f1, f1, C0);
FuzzerInjectionPoint(23);
f1();