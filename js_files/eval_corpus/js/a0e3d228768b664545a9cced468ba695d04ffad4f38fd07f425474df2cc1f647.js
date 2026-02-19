
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [197860115,57842,-14459,-16,1401784937,9223372036854775807,4,32684];
FuzzerInjectionPoint(2);
const v1 = [-4096,6,977938630,35991,536870887];
FuzzerInjectionPoint(3);
const v2 = [1e-15,646.3763359711004,-1e-15,-1000000000.0,0.4260356469457214,-5.980583245907436,-2.0,-9.471286737353397,865.7145508523545];
FuzzerInjectionPoint(4);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    a6[7] = a6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F3(v0, v2);
FuzzerInjectionPoint(9);
class C10 {

    constructor(a12, a13) {
FuzzerInjectionPoint(11);
        a12.f = a12;
FuzzerInjectionPoint(12);
    }

    e = F3;

}
FuzzerInjectionPoint(15);
const v14 = new C10(v1);
FuzzerInjectionPoint(16);
const v15 = v14.e;
FuzzerInjectionPoint(17);
new v15(v0, v1);
FuzzerInjectionPoint(18);
const v18 = new Uint8ClampedArray(v2, v15);
FuzzerInjectionPoint(19);
const t18 = v18.constructor;
FuzzerInjectionPoint(20);
new t18(v2);