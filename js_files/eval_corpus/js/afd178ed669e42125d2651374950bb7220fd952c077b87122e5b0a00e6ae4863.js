
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v3;
FuzzerInjectionPoint(2);
try { v3 = Array.apply(Array, 3878); } catch (e) {}
FuzzerInjectionPoint(3);
const v6 = [255,8,-4,1,1318086974];
FuzzerInjectionPoint(4);
const v9 = {

    valueOf() {
FuzzerInjectionPoint(6);
        const t0 = "dNd";
FuzzerInjectionPoint(7);
        t0[2699094064] -= v6;
FuzzerInjectionPoint(8);
        return v3;
FuzzerInjectionPoint(9);
    },

};
FuzzerInjectionPoint(11);
class C10 {

    m(a12, a13) {
FuzzerInjectionPoint(13);
        let {"g":v14,} = this;
FuzzerInjectionPoint(14);
    }

}
FuzzerInjectionPoint(16);
([3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592]).findIndex(Array);