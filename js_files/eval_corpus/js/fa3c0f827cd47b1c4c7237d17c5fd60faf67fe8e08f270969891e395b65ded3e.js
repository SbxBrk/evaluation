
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
    const v15 = {

        m(a13, a14) {
FuzzerInjectionPoint(8);
            v6 /= a13;
FuzzerInjectionPoint(9);
            v1[a14] = a13;
FuzzerInjectionPoint(10);
            return -1.7607317254701084e+307;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    v15.m(20074, v6);
FuzzerInjectionPoint(14);
    return v15.m(a11);
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f8(C3, -256, -256);
FuzzerInjectionPoint(17);
const v19 = f8(-1.7607317254701084e+307, true, -1.7607317254701084e+307);
FuzzerInjectionPoint(18);
f8(v19, v19, C3);