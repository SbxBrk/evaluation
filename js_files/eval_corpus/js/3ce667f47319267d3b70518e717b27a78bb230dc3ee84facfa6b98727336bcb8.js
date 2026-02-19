
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    o(a2, a3) {
FuzzerInjectionPoint(3);
        let v4 = 0;
FuzzerInjectionPoint(4);
        while (v4 < 3) {
FuzzerInjectionPoint(5);
            super[this];
FuzzerInjectionPoint(6);
            const v8 = /[x\dz]/dvsg;
FuzzerInjectionPoint(7);
            v4++;
FuzzerInjectionPoint(8);
            v8 | -256;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
const v12 = new C0();
FuzzerInjectionPoint(13);
function f13(a14) {
FuzzerInjectionPoint(14);
    try {
FuzzerInjectionPoint(15);
        v12.o(f13, C0, C0);
FuzzerInjectionPoint(16);
    } catch(e16) {
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return f13;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f13(f13());
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f13);
FuzzerInjectionPoint(22);
f13();