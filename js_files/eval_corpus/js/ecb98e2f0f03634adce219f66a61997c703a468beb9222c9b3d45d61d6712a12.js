
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C4 {

    static p(a6, a7) {
FuzzerInjectionPoint(3);
        Float32Array();
FuzzerInjectionPoint(4);
        Int32Array();
FuzzerInjectionPoint(5);
        BigUint64Array();
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v14 = new C4();
FuzzerInjectionPoint(9);
const v15 = new C4();
FuzzerInjectionPoint(10);
v15[-4.0] = v15;
FuzzerInjectionPoint(11);
let v16;
FuzzerInjectionPoint(12);
try { v16 = C4(); } catch (e) {}
FuzzerInjectionPoint(13);
try { v16(-4.0, C4, 4); } catch (e) {}
FuzzerInjectionPoint(14);
v14[182];
FuzzerInjectionPoint(15);
v15[NaN];
FuzzerInjectionPoint(16);
const v20 = new C4();
FuzzerInjectionPoint(17);
class C21 extends C4 {

    #a = 2026702522;

    [2026702522];

    #valueOf(a23, a24, a25, a26) {
FuzzerInjectionPoint(21);
        v20[4294967296] /= 4;
FuzzerInjectionPoint(22);
        let [v28,,v29,v30] = super.b;
FuzzerInjectionPoint(23);
        Reflect.construct();
FuzzerInjectionPoint(24);
    }

    static [v20];

}