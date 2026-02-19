
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2, a3) {

        const v4 = this.constructor;

        const v5 = /TB(?<a>.)\k<a>abc|def|ghi(ab)\1[\cA](?:a{5,1000000}){3,1000000}/mudgy;

        const v6 = /xyz{1,}^xxx$/vgy;

        const v8 = ("d").replace(v5, v6);

        try { new v4(v6, v6, "d", v8, v4); } catch (e) {}

    }

}

new C0(C0, C0);