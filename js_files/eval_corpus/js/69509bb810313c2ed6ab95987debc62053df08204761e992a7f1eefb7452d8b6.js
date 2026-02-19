
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    return 2052097803;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(5);
const v5 = {};
FuzzerInjectionPoint(6);
v5.get = f1;
FuzzerInjectionPoint(7);
const v6 = new Proxy(v4, v5);
FuzzerInjectionPoint(8);
const v10 = {

    h: v6,

    get f() {
FuzzerInjectionPoint(11);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(12);
        return Proxy;
FuzzerInjectionPoint(13);
    },

};
FuzzerInjectionPoint(15);
const v11 = { ...v10 };