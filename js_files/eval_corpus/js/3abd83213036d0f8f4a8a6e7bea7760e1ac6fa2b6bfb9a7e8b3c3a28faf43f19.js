
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static #toString(a5) {

    }

}

C3.length;
FuzzerInjectionPoint(6);
const v7 = new C3();
FuzzerInjectionPoint(7);
try { v7.constructor(); } catch (e) {}

const v9 = v7?.constructor;
FuzzerInjectionPoint(9);
try { new v9(); } catch (e) {}
FuzzerInjectionPoint(10);
const v11 = new C3();
FuzzerInjectionPoint(11);
const v12 = /Ud/mugiy;
FuzzerInjectionPoint(12);
const v13 = /GC/mdviy;
FuzzerInjectionPoint(13);
function F14(a16, a17) {

    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
    const v18 = this.constructor;

    try { new v18(v12, this); } catch (e) {}

    const t16 = a16?.constructor;

    new t16();
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
new F14(v11);
FuzzerInjectionPoint(21);
new F14(v13, F14);
FuzzerInjectionPoint(22);
class C28 {

    static {

        let v30;

        try {

        const t0 = 1000;

        v30 = t0(1000, this, -2147483648, 1000, -9223372036854775807);

        } catch (e) {}

        const v31 = ("message").match();

        v31.indexOf(v13);

        try { v31(v30, this); } catch (e) {}

    }

}

C28.name;