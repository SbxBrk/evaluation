
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    o(a2, a3) {
FuzzerInjectionPoint(3);
        function f4(a5) {
FuzzerInjectionPoint(4);
            return f4;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        f4(C0);
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
const v7 = new C0();
FuzzerInjectionPoint(10);
function f8() {
FuzzerInjectionPoint(11);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(12);
        v7.o(f8);
FuzzerInjectionPoint(13);
        Float32Array === Int8Array;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return f8;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const t16 = f8();
FuzzerInjectionPoint(18);
t16();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(20);
f8();