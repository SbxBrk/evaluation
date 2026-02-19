
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-31856,-36718,-65537];
FuzzerInjectionPoint(2);
const v2 = new Uint32Array();
FuzzerInjectionPoint(3);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
    const v17 = {

        o(a8, a9) {
FuzzerInjectionPoint(6);
            this.flatMap = v2;
FuzzerInjectionPoint(7);
            this.undefined(f3, a6, a9, a9);
FuzzerInjectionPoint(8);
            a8.flatMap();
FuzzerInjectionPoint(9);
            gc(a8);
FuzzerInjectionPoint(10);
            return a4;
FuzzerInjectionPoint(11);
        },

        [a4](a15, a16) {
FuzzerInjectionPoint(13);
            this.flatMap = v0;
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    try { v17.o(v17); } catch (e) {}
FuzzerInjectionPoint(17);
    let v19;
FuzzerInjectionPoint(18);
    try { v19 = v17.o(); } catch (e) {}
FuzzerInjectionPoint(19);
    return v19;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f3();
FuzzerInjectionPoint(22);
const v21 = f3();
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(24);
f3(Uint32Array, v21, v21);