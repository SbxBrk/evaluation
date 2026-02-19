
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 extends C0 {

}
FuzzerInjectionPoint(5);
const v13 = {

    valueOf(a4, a5) {
FuzzerInjectionPoint(7);
        try { this.valueOf(C1); } catch (e) {}
FuzzerInjectionPoint(8);
        this.__proto__ = a4;
FuzzerInjectionPoint(9);
        return C1;
FuzzerInjectionPoint(10);
    },

    ["xdY"](a8) {
FuzzerInjectionPoint(12);
        const v11 = new Proxy(this, {});
FuzzerInjectionPoint(13);
        v11.valueOf();
FuzzerInjectionPoint(14);
    },

};
FuzzerInjectionPoint(16);
v13.xdY();