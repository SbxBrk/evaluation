
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [197860115,57842,-14459,-16,1401784937,9223372036854775807,4,32684];
FuzzerInjectionPoint(2);
const v2 = [-4096,6,977938630,35991,536870887];
FuzzerInjectionPoint(3);
const v3 = [1e-15,646.3763359711004,-1e-15,-1000000000.0,0.4260356469457214,-5.980583245907436,-2.0,-9.471286737353397,865.7145508523545];
FuzzerInjectionPoint(4);
function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    a7[7] = a8;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v10 = new F4(v1, v3);
FuzzerInjectionPoint(9);
const t8 = v10.constructor;
FuzzerInjectionPoint(10);
new t8(F4, F4);
FuzzerInjectionPoint(11);
class C13 {

    constructor(a15, a16) {
FuzzerInjectionPoint(13);
        const t12 = this.e;
FuzzerInjectionPoint(14);
        new t12(1000.0, this);
FuzzerInjectionPoint(15);
    }

    e = F4;

}
FuzzerInjectionPoint(18);
const v19 = new C13();
FuzzerInjectionPoint(19);
const t18 = v19.e;
FuzzerInjectionPoint(20);
new t18(v1, v2);