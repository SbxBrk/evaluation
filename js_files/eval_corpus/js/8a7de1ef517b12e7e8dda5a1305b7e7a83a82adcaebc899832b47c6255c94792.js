
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    return v1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Object.defineProperty(v1, "toJSON", { set: f2 });
FuzzerInjectionPoint(6);
const v4 = {};
FuzzerInjectionPoint(7);
function f5(a6) {
FuzzerInjectionPoint(8);
    return -663532.7850352083;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
v4.get = f5;
FuzzerInjectionPoint(11);
const v8 = new Proxy(v1, v4);
FuzzerInjectionPoint(12);
const v12 = {

    h: v8,

    get f() {
FuzzerInjectionPoint(15);
        let v11;
FuzzerInjectionPoint(16);
        try { v11 = JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(17);
        return v11;
FuzzerInjectionPoint(18);
    },

};
FuzzerInjectionPoint(20);
const v13 = { ...v12 };