
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    get g() {
FuzzerInjectionPoint(3);
        try { Worker(); } catch (e) {}
FuzzerInjectionPoint(4);
    }

    constructor() {
FuzzerInjectionPoint(6);
        let v4 = this;
FuzzerInjectionPoint(7);
        ({"b":v4,"d":v4,"g":v4,} = v4);
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
const v5 = new C0();
FuzzerInjectionPoint(11);
const v6 = [-195.9747112704382,NaN,639.4777101822372,-0.0,0.02378792146182207];
FuzzerInjectionPoint(12);
v6[2] = v6;
FuzzerInjectionPoint(13);
const v8 = new Uint32Array(v5, C0, v5);
FuzzerInjectionPoint(14);
const t13 = v8.constructor;
FuzzerInjectionPoint(15);
new t13(v6);