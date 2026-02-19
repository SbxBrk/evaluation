
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = /(a)/vsy;
FuzzerInjectionPoint(5);
class C5 {

    static p(a7, a8, a9) {
FuzzerInjectionPoint(7);
        new f0(a7, v4, a8, f0, ...a9);
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
const v15 = new Int8Array(256);
FuzzerInjectionPoint(11);
const v18 = new Uint32Array(Math, 256, 256);
FuzzerInjectionPoint(12);
const t11 = v18.constructor;
FuzzerInjectionPoint(13);
new t11(v15);
FuzzerInjectionPoint(14);
const v23 = new Date();
FuzzerInjectionPoint(15);
v23.getUTCFullYear();