
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
class C2 {

    static #g;

    #p(a4) {
FuzzerInjectionPoint(5);
        try {
FuzzerInjectionPoint(6);
            a4.#g = Set;
FuzzerInjectionPoint(7);
        } catch(e5) {
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        return this;
FuzzerInjectionPoint(10);
    }

    static get b() {
FuzzerInjectionPoint(12);
        class C7 extends Set {

            [this] = this;

            static [Set] = Set;

            [v1] = Set;

        }
FuzzerInjectionPoint(17);
        new C7();
FuzzerInjectionPoint(18);
        new C7();
FuzzerInjectionPoint(19);
        new C7();
FuzzerInjectionPoint(20);
        return v1;
FuzzerInjectionPoint(21);
    }

}
FuzzerInjectionPoint(23);
new C2();
FuzzerInjectionPoint(24);
new C2();
FuzzerInjectionPoint(25);
const v13 = new C2();
FuzzerInjectionPoint(26);
[0.12623724336294861,1000000000.0,-2.2250738585072014e-308,2.2250738585072014e-308];
FuzzerInjectionPoint(27);
[1000000000.0,-4.0,-4.0,-5.0];
FuzzerInjectionPoint(28);
const v16 = [0.44708984674867225,614541.2162056929,-8.938909478448153,3.0,1000000000.0,1.2000793690044924e+308,-225.70824091561838,4.0,-134.06029185587283];
FuzzerInjectionPoint(29);
v16[7];
FuzzerInjectionPoint(30);
class C18 extends Set {

    static #n(a20, a21, a22) {
FuzzerInjectionPoint(32);
        const t31 = {};
FuzzerInjectionPoint(33);
        t31.e = v13;
FuzzerInjectionPoint(34);
        super.size;
FuzzerInjectionPoint(35);
        const v29 = {};
FuzzerInjectionPoint(36);
        v29.e = v13;
FuzzerInjectionPoint(37);
        v29.c = a20;
FuzzerInjectionPoint(38);
        const v30 = {};
FuzzerInjectionPoint(39);
        v30.e = v13;
FuzzerInjectionPoint(40);
        v30.c = a20;
FuzzerInjectionPoint(41);
        v30.h = v16;
FuzzerInjectionPoint(42);
        const v31 = {};
FuzzerInjectionPoint(43);
        v31.e = v13;
FuzzerInjectionPoint(44);
        v31.c = a20;
FuzzerInjectionPoint(45);
        v31.g = a22;
FuzzerInjectionPoint(46);
        return v31;
FuzzerInjectionPoint(47);
    }

}
FuzzerInjectionPoint(49);
new C18();
FuzzerInjectionPoint(50);
new C18();
FuzzerInjectionPoint(51);
const v36 = Array(65537);
FuzzerInjectionPoint(52);
const v39 = new BigUint64Array(2537);
FuzzerInjectionPoint(53);
try { v39.join(v39); } catch (e) {}
FuzzerInjectionPoint(54);
for (const v44 in ({}).constructor.freeze(v36)) {
FuzzerInjectionPoint(55);
}