
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint32Array();
FuzzerInjectionPoint(2);
class C3 {

}
FuzzerInjectionPoint(4);
let v6 = 0.9926807076250675;
FuzzerInjectionPoint(5);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(6);
    a11--;
FuzzerInjectionPoint(7);
    const v16 = {

        m(a14, a15) {
FuzzerInjectionPoint(9);
            v6 /= a14;
FuzzerInjectionPoint(10);
            v1[a15] = a14;
FuzzerInjectionPoint(11);
            return a14;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    v16.m(20074, v6);
FuzzerInjectionPoint(15);
    return v16.m(a11);
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f8(C3, -256, -256);
FuzzerInjectionPoint(18);
f8(-1.7607317254701084e+307, true, -1.7607317254701084e+307);
FuzzerInjectionPoint(19);
f8(Uint32Array, -256, true);