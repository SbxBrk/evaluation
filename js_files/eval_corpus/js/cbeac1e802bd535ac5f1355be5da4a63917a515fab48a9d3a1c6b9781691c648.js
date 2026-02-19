
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [562442808,-65537,-16,65536,7,61727,-65536,4294967296,-14198];
FuzzerInjectionPoint(2);
class C4 {

    static {
FuzzerInjectionPoint(4);
        new this();
FuzzerInjectionPoint(5);
    }

    constructor(a8, a9) {
FuzzerInjectionPoint(7);
        ({"unicode":v0,} = /la*b/udsg);
FuzzerInjectionPoint(8);
        const v11 = this.constructor;
FuzzerInjectionPoint(9);
        try { new v11(); } catch (e) {}
FuzzerInjectionPoint(10);
    }

}