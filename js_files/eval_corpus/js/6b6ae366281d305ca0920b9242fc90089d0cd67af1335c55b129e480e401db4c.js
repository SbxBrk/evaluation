
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = -24929n;
FuzzerInjectionPoint(2);
class C5 {

    9;

    n(a7, a8, a9, a10) {
FuzzerInjectionPoint(5);
        a8.__proto__ = this;
FuzzerInjectionPoint(6);
        v1 -= super[a10];
FuzzerInjectionPoint(7);
        +a10;
FuzzerInjectionPoint(8);
        return a9;
FuzzerInjectionPoint(9);
    }

    constructor(a14, a15) {
FuzzerInjectionPoint(11);
        a15.trimLeft(...a15, ...a14, "byteLength", 1n, 1n);
FuzzerInjectionPoint(12);
        try {
FuzzerInjectionPoint(13);
        const t0 = "string";
FuzzerInjectionPoint(14);
        new t0("byteLength");
FuzzerInjectionPoint(15);
        } catch (e) {}
FuzzerInjectionPoint(16);
        const v18 = `
FuzzerInjectionPoint(17);
            const v19 = /(zz)/mudg;
FuzzerInjectionPoint(18);
            const v20 = /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(19);
            class C21 {

            }
FuzzerInjectionPoint(21);
            C21[v20] /= v19;
FuzzerInjectionPoint(22);
        `;
FuzzerInjectionPoint(23);
        eval(v18);
FuzzerInjectionPoint(24);
    }

}
FuzzerInjectionPoint(26);
new C5("string", "string");
FuzzerInjectionPoint(27);
new C5("growable", "growable");