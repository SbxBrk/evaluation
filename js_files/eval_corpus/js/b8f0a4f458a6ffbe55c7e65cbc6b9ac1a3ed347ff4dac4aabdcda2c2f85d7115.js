
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(2);
const v3 = {};
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
    return 1.3920050504351093e+308;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v3.get = f4;
FuzzerInjectionPoint(7);
const v7 = new Proxy(v2, v3);
FuzzerInjectionPoint(8);
const v11 = {

    h: v7,

    get f() {
FuzzerInjectionPoint(11);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(12);
        return v2;
FuzzerInjectionPoint(13);
    },

};
FuzzerInjectionPoint(15);
const v12 = { ...v11 };