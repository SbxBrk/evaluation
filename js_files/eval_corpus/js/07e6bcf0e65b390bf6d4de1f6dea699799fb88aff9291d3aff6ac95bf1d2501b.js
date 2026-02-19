
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v10 = {

    valueOf(a2, a3) {
FuzzerInjectionPoint(3);
        this.__proto__ = a2;
FuzzerInjectionPoint(4);
        return this;
FuzzerInjectionPoint(5);
    },

    ["xdY"](a5) {
FuzzerInjectionPoint(7);
        const v6 = {};
FuzzerInjectionPoint(8);
        const v8 = new Proxy(this, v6);
FuzzerInjectionPoint(9);
        v8.valueOf(v6);
FuzzerInjectionPoint(10);
    },

};
FuzzerInjectionPoint(12);
v10.xdY("xdY", "xdY", v10, v10, v10);