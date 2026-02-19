
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(2);
const v3 = {};
FuzzerInjectionPoint(3);
v3.get = Array;
FuzzerInjectionPoint(4);
const v4 = new Proxy(v2, v3);
FuzzerInjectionPoint(5);
const v8 = {

    h: v4,

    get f() {
FuzzerInjectionPoint(8);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(9);
        return Proxy;
FuzzerInjectionPoint(10);
    },

};
FuzzerInjectionPoint(12);
const v9 = { ...v8 };