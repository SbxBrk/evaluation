
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2) {
FuzzerInjectionPoint(3);
        const v3 = {};
FuzzerInjectionPoint(4);
        v3.setPrototypeOf = v3;
FuzzerInjectionPoint(5);
        const v5 = new Proxy(this, v3);
FuzzerInjectionPoint(6);
        return v5;
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
const v6 = new C0();
FuzzerInjectionPoint(10);
const v7 = [v6,v6,v6];
FuzzerInjectionPoint(11);
const v16 = {

    p(a9, a10) {
FuzzerInjectionPoint(13);
        let v11 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);
FuzzerInjectionPoint(14);
        function f12(a13, a14) {
FuzzerInjectionPoint(15);
            v6.__proto__ = v7;
FuzzerInjectionPoint(16);
            return C0;
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        v11.constructor = f12;
FuzzerInjectionPoint(19);
        try { v11.constructor(); } catch (e) {}
FuzzerInjectionPoint(20);
        return C0;
FuzzerInjectionPoint(21);
    },

};
FuzzerInjectionPoint(23);
v16["p"]();