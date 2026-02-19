
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    let v2 = a1 >>> a1;
FuzzerInjectionPoint(3);
    v2--;
FuzzerInjectionPoint(4);
    const t3 = {};
FuzzerInjectionPoint(5);
    t3[65536] = v2;
FuzzerInjectionPoint(6);
    class C6 {

        static n(a8, a9) {
FuzzerInjectionPoint(8);
            this.length = this;
FuzzerInjectionPoint(9);
            "-5" instanceof a8;
FuzzerInjectionPoint(10);
        }

    }
FuzzerInjectionPoint(12);
    try { C6.n(); } catch (e) {}
FuzzerInjectionPoint(13);
    return C6;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v12 = f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
f0(v12);