
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(2);
const v2 = {};
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    Proxy(a5, v2);
FuzzerInjectionPoint(5);
    return a4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v2.get = f3;
FuzzerInjectionPoint(8);
const v7 = new Proxy(v1, v2);
FuzzerInjectionPoint(9);
const v11 = {

    get f() {
FuzzerInjectionPoint(11);
        try { JSON.stringify(v7, v7); } catch (e) {}
FuzzerInjectionPoint(12);
        return v2;
FuzzerInjectionPoint(13);
    },

};
FuzzerInjectionPoint(15);
const v12 = { ...v11 };