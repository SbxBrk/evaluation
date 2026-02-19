
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [197860115,57842,-14459,-16,1401784937,9223372036854775807,4,32684];
FuzzerInjectionPoint(2);
const v1 = [4.0,2.4416926229794817e+307,-161.43487268538092,-1000000.0,-5.8832460418098265,Infinity,-1000000000.0,-1.785415885092376e+308];
FuzzerInjectionPoint(3);
const v2 = [1e-15,646.3763359711004,-1e-15,-1000000000.0,0.4260356469457214,-5.980583245907436,-2.0,-9.471286737353397,865.7145508523545];
FuzzerInjectionPoint(4);
const v3 = [-0.0];
FuzzerInjectionPoint(5);
function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    a9[7] = a9;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v10 = new F4(v0, v2, v2, v2);
FuzzerInjectionPoint(10);
new F4(v2, v0, v3, v1);
FuzzerInjectionPoint(11);
new F4(v1, v2, v1, v3);
FuzzerInjectionPoint(12);
class C13 {

    constructor(a15, a16) {
FuzzerInjectionPoint(14);
        v3[Symbol.hasInstance] = v1;
FuzzerInjectionPoint(15);
    }

    e = F4;

}
FuzzerInjectionPoint(18);
new C13(v1, F4);
FuzzerInjectionPoint(19);
const v20 = new C13();
FuzzerInjectionPoint(20);
const t19 = v20.e;
FuzzerInjectionPoint(21);
new t19(v10, v3, v3, v3);