
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function F4(a6, a7) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    this.c = a6;
FuzzerInjectionPoint(5);
    this.g = 33808;
FuzzerInjectionPoint(6);
    this.d = 0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v8 = new F4(-268435456);
FuzzerInjectionPoint(9);
const v10 = [642.0096080265992,-5.781232478392731e+307,1000000000000.0,-751046.7547856743];
FuzzerInjectionPoint(10);
class C11 {

    constructor(a13) {
FuzzerInjectionPoint(12);
        const v15 = new ArrayBuffer(C11, C11);
FuzzerInjectionPoint(13);
        const v16 = {

            536870889: v0,

            g: 10,

            4: v8,

            f: 10,

            value: v15,

        };
FuzzerInjectionPoint(20);
        return v16;
FuzzerInjectionPoint(21);
    }

}
FuzzerInjectionPoint(23);
C11.maxByteLength = v10;
FuzzerInjectionPoint(24);
const v17 = new C11();
FuzzerInjectionPoint(25);
v17[3] = -268435456;
FuzzerInjectionPoint(26);
d8.serializer.serialize(v17);